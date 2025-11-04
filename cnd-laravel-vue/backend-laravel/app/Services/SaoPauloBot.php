<?php
namespace App\Services;

class SaoPauloBot {
    public static function fetchCND($cnpj) {
        // Simulated bot result — replace with real crawler/integration
        $file = 'storage/app/pdfs/sp_' . $cnpj . '.pdf';
        // create dummy file if not exists
        if (!file_exists(base_path($file))) {
            file_put_contents(base_path($file), "Dummy PDF SP for $cnpj");
        }
        return [
            'status' => 'OK',
            'mensagem' => 'CND encontrada',
            'arquivo' => $file
        ];
    }
}
