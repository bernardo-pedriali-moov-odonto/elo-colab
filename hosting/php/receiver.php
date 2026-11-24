<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, string $message, array $extra = []): never {
    http_response_code($status);
    echo json_encode(array_merge(['message' => $message], $extra), JSON_UNESCAPED_UNICODE);
    exit;
}

function stringLength(string $value): int {
    return preg_match_all('/./us', $value);
}

function validationError(string $field, string $message): never {
    reply(400, $message, ['field' => $field]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    reply(405, 'Utilize o formulário para enviar um pedido de visita.');
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = parse_url($origin, PHP_URL_HOST);
    $originPort = parse_url($origin, PHP_URL_PORT);
    $expected = strtolower((string) $originHost . ($originPort !== null ? ':' . $originPort : ''));
    if (!$originHost || $expected !== strtolower($_SERVER['HTTP_HOST'] ?? '')) {
        reply(403, 'Origem da solicitação não permitida.');
    }
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    reply(415, 'Envie os dados do formulário em JSON.');
}
$raw = file_get_contents('php://input', false, null, 0, 16385);
if ($raw === false || strlen($raw) > 16384) reply(413, 'Solicitação muito grande.');
try {
    $input = json_decode($raw, true, 16, JSON_THROW_ON_ERROR);
} catch (JsonException $exception) {
    reply(400, 'Solicitação inválida.');
}
if (!is_array($input) || array_is_list($input)) reply(400, 'Solicitação inválida.');
foreach (['name', 'phone', 'interest'] as $field) {
    if (!isset($input[$field]) || !is_string($input[$field])) validationError($field, 'Preencha este campo corretamente.');
}
if (isset($input['specialty']) && !is_string($input['specialty'])) validationError('specialty', 'Informe uma especialidade válida.');
$name = trim($input['name']);
$phoneInput = $input['phone'];
$phone = preg_replace('/\D/', '', $phoneInput);
$specialty = trim($input['specialty'] ?? '');
$interest = $input['interest'];
if (stringLength($name) < 3 || stringLength($name) > 150 || count(preg_split('/\s+/u', $name)) < 2) {
    validationError('name', 'Informe seu nome completo (nome e sobrenome).');
}
if (strlen($phoneInput) > 30 || !preg_match('/^\d{2}9\d{8}$/D', $phone)) {
    validationError('phone', 'Informe um WhatsApp válido com DDD.');
}
if (stringLength($specialty) > 150) validationError('specialty', 'Use até 150 caracteres.');

try {
    $private = realpath(__DIR__);
    $public = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    if (!$private || !$public || $private === $public || str_starts_with($private . '/', $public . '/')) {
        throw new RuntimeException('O diretório privado não pode ficar dentro da pasta pública.');
    }
    $contract = json_decode(file_get_contents(__DIR__ . '/contract.json'), true, 16, JSON_THROW_ON_ERROR);
    if (!in_array(substr($phone, 0, 2), $contract['validDdds'], true)) validationError('phone', 'Informe um DDD brasileiro válido.');
    if (!in_array($interest, $contract['interests'], true)) validationError('interest', 'Selecione seu interesse principal.');
    $dataDirectory = __DIR__ . '/data';
    if (!is_dir($dataDirectory) || !is_writable($dataDirectory)) throw new RuntimeException('Diretório de dados indisponível.');
    umask(0077);

    // One bounded file per day, with a per-IP rate limit; raw IPs are never saved.
    $ratePath = $dataDirectory . '/rate-' . gmdate('Y-m-d') . '.json';
    $rateHandle = fopen($ratePath, 'c+');
    if (!$rateHandle || !flock($rateHandle, LOCK_EX)) throw new RuntimeException('Controle de envio indisponível.');
    try {
        chmod($ratePath, 0600);
        $rateRaw = stream_get_contents($rateHandle);
        $rates = $rateRaw === '' ? [] : json_decode($rateRaw, true, 32, JSON_THROW_ON_ERROR);
        $now = time();
        $rates = array_filter($rates, fn ($entry) => $entry['start'] > $now - 600);
        $key = hash('sha256', gmdate('Y-m-d') . ':' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
        $entry = $rates[$key] ?? ['start' => $now, 'count' => 0];
        if ($entry['count'] >= 10) {
            header('Retry-After: 600');
            reply(429, 'Muitos pedidos em sequência. Aguarde alguns minutos ou fale pelo WhatsApp.');
        }
        $entry['count']++;
        $rates[$key] = $entry;
        $rateJson = json_encode($rates, JSON_THROW_ON_ERROR);
        rewind($rateHandle);
        if (!ftruncate($rateHandle, 0) || fwrite($rateHandle, $rateJson) !== strlen($rateJson) || !fflush($rateHandle)) {
            throw new RuntimeException('Não foi possível registrar o controle de envio.');
        }
    } finally {
        flock($rateHandle, LOCK_UN);
        fclose($rateHandle);
    }

    $id = bin2hex(random_bytes(16));
    $record = [
        'id' => $id, 'createdAt' => gmdate('c'), 'name' => $name, 'phone' => $phone,
        'specialty' => $specialty, 'interest' => $interest,
    ];
    $line = json_encode($record, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR) . "\n";
    $path = $dataDirectory . '/leads-' . gmdate('Y-m') . '.jsonl';
    $handle = fopen($path, 'c+');
    if (!$handle || !flock($handle, LOCK_EX)) throw new RuntimeException('Armazenamento indisponível.');
    try {
        chmod($path, 0600);
        fseek($handle, 0, SEEK_END);
        $start = ftell($handle);
        if (fwrite($handle, $line) !== strlen($line) || !fflush($handle)) {
            ftruncate($handle, $start);
            throw new RuntimeException('Não foi possível gravar o pedido.');
        }
    } finally {
        flock($handle, LOCK_UN);
        fclose($handle);
    }
    reply(201, 'Recebemos seu pedido de visita. Nossa equipe entrará em contato para combinar o melhor horário.', ['id' => $id]);
} catch (Throwable $exception) {
    error_log('ELO CoLab: falha no armazenamento de um pedido de visita.');
    reply(503, 'Não foi possível salvar seu pedido. Tente novamente ou fale com nossa equipe pelo WhatsApp.');
}
