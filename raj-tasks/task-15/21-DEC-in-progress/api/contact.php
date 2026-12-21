<?php
/**
 * RAJ INDUSTRIAL — Lightweight, Database-Free Consultation Endpoint
 * Compatible with PHP 7.4+ / 8.x on Linux Shared Hosting (cPanel / DirectAdmin)
 *
 * Security & Privacy Guarantees:
 * - Zero database usage; zero storage of personal information on disk.
 * - Session-backed CSRF token verification.
 * - Honeypot check & hashed-IP temporary rate limiting in sys_get_temp_dir().
 * - Strict input validation, length caps, and SMTP header-injection stripping.
 * - Never claims an email was sent unless mail() is configured and returns true.
 */

declare(strict_types=1);

define('RAJ_CONTACT_INTERNAL', true);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

session_set_cookie_params([
    'httponly' => true,
    'samesite' => 'Strict',
    'secure'   => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
]);
@session_start();

$configFile = __DIR__ . '/contact-config.php';
$config = is_file($configFile) ? require $configFile : ['enabled' => false];

$isConfigured = !empty($config['enabled'])
    && !empty($config['recipient_email'])
    && filter_var($config['recipient_email'], FILTER_VALIDATE_EMAIL);

// GET ?action=token or ?action=status
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (empty($_SESSION['raj_csrf_token'])) {
        $_SESSION['raj_csrf_token'] = bin2hex(random_bytes(24));
    }
    echo json_encode([
        'ok'         => true,
        'configured' => $isConfigured,
        'csrfToken'  => $_SESSION['raj_csrf_token'],
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'sent' => false, 'error' => 'Method not allowed']);
    exit;
}

// Parse JSON body
$rawBody = file_get_contents('php://input');
if ($rawBody === false || strlen($rawBody) > 16384) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'sent' => false, 'error' => 'Invalid payload size']);
    exit;
}

$data = json_decode($rawBody, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'sent' => false, 'error' => 'Malformed JSON']);
    exit;
}

// Honeypot check
if (!empty($data['company_fax_hp'])) {
    echo json_encode(['ok' => true, 'sent' => false]);
    exit;
}

// If not yet configured by hosting admin, respond honestly so client triggers fallback brief
if (!$isConfigured) {
    echo json_encode([
        'ok'         => false,
        'configured' => false,
        'sent'       => false,
        'reason'     => 'mail_not_configured',
    ]);
    exit;
}

// CSRF verification when session token exists
if (!empty($_SESSION['raj_csrf_token'])) {
    $clientToken = isset($data['csrfToken']) ? (string)$data['csrfToken'] : '';
    if ($clientToken === '' || !hash_equals($_SESSION['raj_csrf_token'], $clientToken)) {
        http_response_code(403);
        echo json_encode(['ok' => false, 'sent' => false, 'error' => 'CSRF token mismatch']);
        exit;
    }
}

// Basic privacy-preserving rate limit (stores only SHA-256 hash of IP + timestamp)
$ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0') . '::raj_industrial_rl');
$rlPath = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'raj_rl_' . substr($ipHash, 0, 20) . '.tmp';
$cooldown = (int)($config['rate_limit_sec'] ?? 45);
if (is_file($rlPath) && (time() - (int)@filemtime($rlPath)) < $cooldown) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'sent' => false, 'error' => 'Rate limit active']);
    exit;
}

function clean_line(string $val, int $maxLen = 200): string {
    $val = trim(strip_tags($val));
    $val = str_replace(["\r", "\n", "\0"], ' ', $val);
    return mb_substr($val, 0, $maxLen, 'UTF-8');
}

function clean_block(string $val, int $maxLen = 2000): string {
    $val = trim(strip_tags($val));
    $val = str_replace("\0", '', $val);
    return mb_substr($val, 0, $maxLen, 'UTF-8');
}

$name      = clean_line((string)($data['name'] ?? ''), 120);
$company   = clean_line((string)($data['company'] ?? ''), 150);
$industry  = clean_line((string)($data['industryLabel'] ?? $data['industry'] ?? ''), 150);
$position  = clean_line((string)($data['position'] ?? ''), 120);
$contact   = clean_line((string)($data['contact'] ?? ''), 160);
$challenge = clean_line((string)($data['challengeLabel'] ?? $data['challenge'] ?? ''), 180);
$service   = clean_line((string)($data['serviceLabel'] ?? $data['service'] ?? ''), 180);
$message   = clean_block((string)($data['message'] ?? ''), 2000);

if (mb_strlen($name, 'UTF-8') < 2 || mb_strlen($company, 'UTF-8') < 2 || $industry === '' || $position === '' || $contact === '' || $challenge === '' || $service === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'sent' => false, 'error' => 'Missing required fields']);
    exit;
}

$subjectPrefix = clean_line((string)($config['subject_prefix'] ?? '[RAJ INDUSTRIAL]'), 60);
$rawSubject = $subjectPrefix . ' ' . $company . ' — ' . $service;
$encodedSubject = '=?UTF-8?B?' . base64_encode($rawSubject) . '?=';

$bodyLines = [
    "RAJ INDUSTRIAL — Industrial Consultation Request",
    "================================================",
    "Submitted (UTC): " . gmdate('Y-m-d H:i:s'),
    "Name:            " . $name,
    "Company:         " . $company,
    "Position:        " . $position,
    "Sector:          " . $industry,
    "Contact:         " . $contact,
    "Main Challenge:  " . $challenge,
    "Requested Scope: " . $service,
    "------------------------------------------------",
    "Additional Notes:",
    ($message !== '' ? $message : '—'),
];
$body = implode("\r\n", $bodyLines);

$fromEmail = !empty($config['from_email']) && filter_var($config['from_email'], FILTER_VALIDATE_EMAIL)
    ? $config['from_email']
    : 'noreply@' . preg_replace('/[^a-zA-Z0-9.\-]/', '', ($_SERVER['HTTP_HOST'] ?? 'localhost'));

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: RAJ INDUSTRIAL <' . $fromEmail . '>',
    'X-Mailer: RAJ-Industrial-Platform/1.0',
];
if (filter_var($contact, FILTER_VALIDATE_EMAIL)) {
    $headers[] = 'Reply-To: ' . $contact;
}

$sent = @mail($config['recipient_email'], $encodedSubject, $body, implode("\r\n", $headers));
if ($sent) {
    @touch($rlPath);
    echo json_encode(['ok' => true, 'configured' => true, 'sent' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'configured' => true, 'sent' => false, 'error' => 'Mail transport failed']);
}
