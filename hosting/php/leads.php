<?php
declare(strict_types=1);

// The receiver and all personal data MUST stay above the public document root.
$privateDirectory = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'elo-private';
if (!is_file($privateDirectory . '/receiver.php')) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['message' => 'Formulário indisponível. Fale com nossa equipe pelo WhatsApp.']);
    exit;
}
require $privateDirectory . '/receiver.php';
