<?php
/**
 * Registration handler — emails one submission to the studio inbox.
 *
 * Lives in public/ so Vite copies it into the build untouched, and runs on
 * Hostinger's PHP. The SPA rewrite in .htaccess only fires for paths that are
 * not real files, so this is reached directly rather than swallowed by
 * index.html.
 *
 * ---------------------------------------------------------------------------
 * SET THESE TWO before going live.
 *
 * MAIL_FROM must be a real mailbox on this domain. Sending "from" the visitor's
 * own address is the single most common reason these emails land in spam: the
 * domain's SPF record does not authorise Hostinger to send as gmail.com, so the
 * message fails authentication. The visitor's address goes in Reply-To instead,
 * so hitting reply still reaches them.
 * ---------------------------------------------------------------------------
 */
const MAIL_TO   = 'info@thedancedirector.com';
const MAIL_FROM = 'info@thedancedirector.com';

header('Content-Type: application/json; charset=utf-8');
// A cached response to a form post would be actively harmful, and the site's
// .htaccess sets a default CDN cache header for everything.
header('Cache-Control: no-store');

function fail(int $status, string $message): void {
    http_response_code($status);
    echo json_encode(['ok' => false, 'error' => $message]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    fail(405, 'Method not allowed.');
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    fail(400, 'Malformed request.');
}

/** Trim and collapse whitespace; also flattens the CR/LF used for header injection. */
function clean($value): string {
    return trim(preg_replace('/\s+/u', ' ', (string) ($value ?? '')));
}

$firstName  = clean($data['firstName']  ?? '');
$lastName   = clean($data['lastName']   ?? '');
$email      = clean($data['email']      ?? '');
$phone      = clean($data['phone']      ?? '');
$country    = clean($data['countryCode'] ?? '');
$location   = clean($data['location']   ?? '');
$consent    = !empty($data['updatesConsent']);
// Honeypot check (_gotcha or legacy website field)
$honeypot = clean($data['_gotcha'] ?? $data['website'] ?? '');
if ($honeypot !== '') {
    // Silent acceptance so bots do not retry with different parameters
    echo json_encode(['ok' => true]);
    exit;
}

// Optional Turnstile verification if secret key is present
$turnstileToken = clean($data['cf-turnstile-response'] ?? '');
$turnstileSecret = getenv('CF_TURNSTILE_SECRET_KEY') ?: '';
if ($turnstileSecret !== '') {
    if ($turnstileToken === '') {
        fail(403, 'Bot verification required.');
    }

    $clientIp = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '';
    if (strpos($clientIp, ',') !== false) {
        $clientIp = trim(explode(',', $clientIp)[0]);
    }

    $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
        'secret'   => $turnstileSecret,
        'response' => $turnstileToken,
        'remoteip' => $clientIp,
    ]));
    $res = curl_exec($ch);
    curl_close($ch);

    $verify = json_decode($res, true);
    if (!($verify['success'] ?? false)) {
        fail(403, 'Bot verification failed.');
    }
}

if ($firstName === '' || $lastName === '') {
    fail(422, 'Please provide your first and last name.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fail(422, 'Please provide a valid email address.');
}
if (strlen(preg_replace('/\D/', '', $phone)) < 8) {
    fail(422, 'Please provide a valid phone number.');
}

$name    = "$firstName $lastName";
$when    = gmdate('Y-m-d H:i') . ' UTC';
$updates = $consent ? 'yes' : 'no';

$subject = "New class registration — $name";
$body = <<<TEXT
A new registration came in from thedancedirector.com.

Name      : $name
Email     : $email
Phone     : $country $phone
Location  : $location
Updates   : $updates
Received  : $when

Reply to this email to reach them directly.
TEXT;

// Headers are assembled from validated values only. $email has passed
// FILTER_VALIDATE_EMAIL and every field has had its newlines collapsed, so
// there is nothing left that can open a second header.
//
// The display name still gets its own pass: angle brackets, quotes and commas
// are structural in an address header, and a name outside ASCII has to be
// encoded or it arrives as mojibake.
$replyName = preg_replace('/[<>",;:\\\\]/', '', $name);
$headers = implode("\r\n", [
    'From: The Dance Director <' . MAIL_FROM . '>',
    'Reply-To: =?UTF-8?B?' . base64_encode($replyName) . '?= <' . $email . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'MIME-Version: 1.0',
    'X-Mailer: PHP/' . phpversion(),
]);

$sent = @mail(MAIL_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers);

if (!$sent) {
    // The visitor is told the truth. A form that reports success while the
    // mail silently failed is worse than one that reports failure, because
    // nobody ever finds out.
    error_log('register.php: mail() failed for ' . $email);
    fail(502, 'We could not send your registration. Please email us directly.');
}

echo json_encode(['ok' => true]);
