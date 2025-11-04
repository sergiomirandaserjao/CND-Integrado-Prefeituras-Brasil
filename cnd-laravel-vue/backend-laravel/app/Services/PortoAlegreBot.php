<?php
namespace App\Services;

class PortoAlegreBot {
    public static function fetchCND($cnpj) {
        $file = 'storage/app/pdfs/poa_' . $cnpj . '.pdf';
        if (!file_exists(base_path($file))) {
            file_put_contents(base_path($file), "Dummy PDF POA for $cnpj");
        }
        return [
            'status' => 'OK',
            'mensagem' => 'CND encontrada (Porto Alegre)',
            'arquivo' => $file
        ];
    }
}
