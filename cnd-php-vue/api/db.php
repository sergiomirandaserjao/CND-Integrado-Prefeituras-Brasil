<?php
$dbfile = __DIR__ . '/../data/cnds.db';
if (!file_exists($dbfile)) {
    $db = new PDO('sqlite:' . $dbfile);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->exec("CREATE TABLE IF NOT EXISTS consultas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cnpj TEXT,
        prefeitura TEXT,
        status TEXT,
        mensagem TEXT,
        arquivo_cnd TEXT,
        data_consulta DATETIME DEFAULT CURRENT_TIMESTAMP
    )");
} else {
    $db = new PDO('sqlite:' . $dbfile);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
}
return $db;
