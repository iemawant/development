<?php
declare(strict_types=1);

/**
 * Task 18 A03 — local-only synthetic contact receiver.
 * QA queue stub only: NOT a production mail handler.
 * Stores request ID, package, timestamp and status only; never stores contact PII.
 */
function respond(int $status, string $title, string $message): never {
    http_response_code($status);
    header('Content-Type: text/html; charset=UTF-8');
    echo '<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">';
    echo '<title>' . htmlspecialchars($title, ENT_QUOTES, 'UTF-8') . '</title><main><h1>' . htmlspecialchars($title, ENT_QUOTES, 'UTF-8') . '</h1>';
    echo '<p role="status" aria-live="polite">' . htmlspecialchars($message, ENT_QUOTES, 'UTF-8') . '</p>';
    echo '<p>این پاسخ فقط متعلق به صف آزمایشی محلی Task 18 است؛ هیچ ایمیل یا پیام واقعی ارسال نشده است.</p></main></html>';
    exit;
}
$host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
$host = preg_replace('/:\d+$/', '', $host);
$remote = (string)($_SERVER['REMOTE_ADDR'] ?? '');
if (!in_array($host, ['localhost', '127.0.0.1', '[::1]', 'rajtm-local.test'], true)
    || !in_array($remote, ['127.0.0.1', '::1'], true)) {
    respond(403, 'دسترسی رد شد', 'این گیرنده فقط روی محیط محلی مجاز است.');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'روش نامعتبر', 'فقط درخواست POST برای آزمون محلی پذیرفته می‌شود.');
}
$name = trim((string)($_POST['name'] ?? ''));
$contact = trim((string)($_POST['contact'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));
$requestId = trim((string)($_POST['qa_request_id'] ?? ''));
$package = trim((string)($_POST['package'] ?? ''));
$consent = isset($_POST['consent']);
$honeypot = trim((string)($_POST['website'] ?? '')) . trim((string)($_POST['_honey'] ?? ''));
if ($honeypot !== '') {
    respond(422, 'درخواست رد شد', 'فیلد ضدربات باید خالی بماند.');
}
if ($name !== 'RAJ QA TEST'
    || !preg_match('/^qa\+[A-Za-z0-9._-]+@example\.invalid$/i', $contact)
    || stripos($message, 'SYNTHETIC TEST ONLY') !== 0
    || !$consent
    || !preg_match('/^RAJ18-[A-Za-z0-9]{8,32}$/', $requestId)
    || !in_array($package, ['', 'start', 'growth', 'develop', 'partner', 'unsure'], true)) {
    respond(422, 'اعتبارسنجی ناموفق', 'فقط دادهٔ ساختگی مستندشده برای این صف محلی پذیرفته می‌شود.');
}
$queuePath = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'raj-task18-contact-test-queue.jsonl';
$fp = @fopen($queuePath, 'c+');
if ($fp === false || !flock($fp, LOCK_EX)) {
    if (is_resource($fp)) fclose($fp);
    respond(500, 'خطای صف آزمایشی', 'صف محلی در دسترس نیست؛ هیچ تحویلی تأیید نشد.');
}
rewind($fp);
while (($line = fgets($fp)) !== false) {
    $record = json_decode($line, true);
    if (is_array($record) && ($record['request_id'] ?? '') === $requestId) {
        flock($fp, LOCK_UN);
        fclose($fp);
        respond(409, 'ارسال تکراری شناسایی شد', 'این شناسه قبلاً در صف آزمایشی ثبت شده و دوباره ذخیره نشد.');
    }
}
$record = [
    'request_id' => $requestId,
    'package' => $package,
    'received_at_utc' => gmdate('c'),
    'status' => 'accepted_local_test_only'
];
fseek($fp, 0, SEEK_END);
$written = fwrite($fp, json_encode($record, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . PHP_EOL);
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);
if ($written === false || $written === 0) {
    respond(500, 'ثبت در صف ناموفق', 'نوشتن رکورد آزمایشی موفق نبود.');
}
respond(200, 'درخواست آزمایشی دریافت شد', 'شناسهٔ ' . $requestId . ' در صف محلی ثبت شد؛ هیچ دادهٔ تماس یا پیام واقعی ذخیره/ارسال نشد.');
