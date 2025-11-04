<?php
class CrawlerCuritiba {
    public static function executar($cnpj) {
        $file = __DIR__ . '/../data/curitiba_' . $cnpj . '.pdf';
        if (!file_exists($file)) file_put_contents($file, 'Dummy PDF Curitiba ' . $cnpj);
        return ['status'=>'OK','mensagem'=>'CND (Curitiba)','arquivo'=>$file];
    }
}
