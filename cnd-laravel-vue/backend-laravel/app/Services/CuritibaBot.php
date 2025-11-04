<?php
namespace App\Services;

class CuritibaBot {
    public static function fetchCND($cnpj) {
        $file = 'storage/app/pdfs/curitiba_' . $cnpj . '.pdf';
        if (!file_exists(base_path($file))) {
            file_put_contents(base_path($file), "Dummy PDF Curitiba for $cnpj");
        }
        return [
            'status' => 'OK',
            'mensagem' => 'CND encontrada (Curitiba)',
            'arquivo' => $file
        ];
    }
}
