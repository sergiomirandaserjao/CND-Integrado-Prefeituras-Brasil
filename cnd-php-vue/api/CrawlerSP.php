<?php
class CrawlerSP {
    public static function executar($cnpj) {
        if (strlen($cnpj) < 14) {
            return ['status'=>'ERRO','mensagem'=>'CNPJ inválido'];
        }
        $file = __DIR__ . '/../data/sp_' . $cnpj . '.pdf';
        if (!file_exists($file)) file_put_contents($file, 'Dummy PDF SP ' . $cnpj);
        return ['status'=>'OK','mensagem'=>'CND encontrada','arquivo'=>$file];
    }
}
