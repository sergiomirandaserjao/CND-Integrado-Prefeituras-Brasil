import json
from django.http import JsonResponse, FileResponse
from django.views import View
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from .models import ConsultaCND
from django.shortcuts import get_object_or_404
from django.conf import settings
import os
from .. import bots as bots_pkg
from bots import sao_paulo_bot, curitiba_bot, porto_alegre_bot

class ConsultaCreateView(View):
    @method_decorator(csrf_exempt)
    def dispatch(self, *args, **kwargs):
        return super().dispatch(*args, **kwargs)

    def post(self, request, cidade):
        try:
            body = json.loads(request.body.decode('utf-8') or '{}')
        except Exception:
            body = {}
        cnpj = body.get('cnpj')
        inscricao = body.get('inscricao')
        if not cnpj:
            return JsonResponse({'error':'CNPJ é obrigatório'}, status=400)
        consulta = ConsultaCND.objects.create(cidade=cidade, cnpj=cnpj, inscricao=inscricao, status='pending')
        # call simulated bot synchronously for skeleton
        key = cidade.lower()
        if key in ('sao_paulo','sao-paulo','sp'):
            result = sao_paulo_bot.fetch_cnd(cnpj, inscricao)
        elif key == 'curitiba':
            result = curitiba_bot.fetch_cnd(cnpj, inscricao)
        elif key in ('porto_alegre','porto-alegre','poa'):
            result = porto_alegre_bot.fetch_cnd(cnpj, inscricao)
        else:
            consulta.status = 'unsupported'
            consulta.save()
            return JsonResponse({'error':'Cidade não suportada'}, status=404)
        # Update model
        consulta.status = result.get('status','error')
        consulta.pdf_path = result.get('pdf_path')
        consulta.data_emissao = result.get('data_emissao')
        consulta.valida_ate = result.get('valida_ate')
        consulta.save()
        return JsonResponse({'id': consulta.id, 'status': consulta.status, 'pdf_path': consulta.pdf_path})

class ConsultaStatusView(View):
    def get(self, request, pk):
        consulta = get_object_or_404(ConsultaCND, pk=pk)
        return JsonResponse(consulta.as_dict())

class DownloadView(View):
    def get(self, request, pk):
        consulta = get_object_or_404(ConsultaCND, pk=pk)
        if not consulta.pdf_path:
            return JsonResponse({'error':'PDF não disponível'}, status=404)
        # serve static file
        file_path = os.path.join(settings.BASE_DIR, consulta.pdf_path.lstrip('/'))
        if not os.path.exists(file_path):
            return JsonResponse({'error':'Arquivo não encontrado'}, status=404)
        return FileResponse(open(file_path, 'rb'), as_attachment=True, filename=os.path.basename(file_path))

class LogsView(View):
    def get(self, request):
        logs = ConsultaCND.objects.all().order_by('-data_consulta')[:200]
        data = [l.as_dict() for l in logs]
        return JsonResponse(data, safe=False)
