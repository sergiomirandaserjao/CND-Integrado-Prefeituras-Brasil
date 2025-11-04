<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Consulta;
use App\Services\SaoPauloBot;
use App\Services\CuritibaBot;
use App\Services\PortoAlegreBot;

class CNDController extends Controller
{
    public function consultar(Request $request, $cidade)
    {
        $data = $request->validate([
            'cnpj' => 'required',
            'inscricao' => 'nullable'
        ]);

        $pref = strtolower($cidade);
        $result = null;

        switch($pref) {
            case 'sao_paulo':
                $result = SaoPauloBot::fetchCND($data['cnpj']);
                break;
            case 'curitiba':
                $result = CuritibaBot::fetchCND($data['cnpj']);
                break;
            case 'porto_alegre':
                $result = PortoAlegreBot::fetchCND($data['cnpj']);
                break;
            default:
                return response()->json(['error'=>'Prefeitura não suportada'], 400);
        }

        $consulta = Consulta::create([
            'cnpj' => $data['cnpj'],
            'prefeitura' => $cidade,
            'status' => $result['status'],
            'mensagem' => $result['mensagem'] ?? null,
            'arquivo_cnd' => $result['arquivo'] ?? null
        ]);

        return response()->json($consulta);
    }

    public function status($id)
    {
        return response()->json(Consulta::findOrFail($id));
    }

    public function logs()
    {
        return response()->json(Consulta::orderByDesc('id')->get());
    }
}
