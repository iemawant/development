<?php
/**
 * RAJ INDUSTRIAL — Optional PHP Contact Endpoint Configuration
 * Direct HTTP access is blocked via RAJ_CONTACT_INTERNAL constant & .htaccess.
 *
 * SETUP ON DIRECTADMIN / CPANEL SHARED HOSTING:
 * 1. Set 'enabled' => true
 * 2. Set 'recipient_email' to an official Team RAJ mailbox (e.g. 'industrial@yourdomain.ir')
 * 3. Set 'from_email' to an address on the hosted domain (e.g. 'noreply@yourdomain.ir')
 *    so SPF/DKIM checks pass on Linux shared hosting mail servers.
 */

if (!defined('RAJ_CONTACT_INTERNAL')) {
    http_response_code(403);
    exit('Forbidden');
}

return [
    'enabled'          => false,
    'recipient_email'  => '', // Configure official Team RAJ recipient email here
    'from_email'       => '', // Configure hosted domain sender address here
    'subject_prefix'   => '[RAJ INDUSTRIAL Consultation]',
    'rate_limit_sec'   => 45, // Minimum seconds between submissions per hashed client IP
];
