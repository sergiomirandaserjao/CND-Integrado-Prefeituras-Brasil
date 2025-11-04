<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$db = require __DIR__ . '/db.php';
require_once 'CrawlerSP.php';
require_once 'CrawlerCuritiba.php';

$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $cnpj = $input['cnpj'] ?? '';
    $prefeitura = strtolower($input['prefeitura'] ?? '');
    if ($prefeitura === 'sao_paulo') {
        $res = CrawlerSP::executar($cnpj);
    } elseif ($prefeitura === 'curitiba') {
        $res = CrawlerCuritiba::executar($cnpj);
    } else {
        echo json_encode(['error'=>'Prefeitura não suportada']);
        exit;
    }
    $stmt = $db->prepare('INSERT INTO consultas (cnpj,prefeitura,status,mensagem,arquivo_cnd) VALUES (?,?,?,?,?)');
    $stmt->execute([$cnpj, $prefeitura, $res['status'], $res['mensagem'], $res['arquivo']]);
    echo json_encode($res);
    exit;
} elseif ($method === 'GET') {
    $rows = $db->query('SELECT * FROM consultas ORDER BY id DESC')->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($rows);
    exit;
}
echo json_encode(['error'=>'Método não suportado']);
