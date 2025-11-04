import os
from datetime import date, timedelta

def fetch_cnd(cnpj, inscricao=None):
    pdf_rel = '/static/pdfs/portoalegre-cnd.pdf'
    today = date.today()
    return {
        'status': 'success',
        'pdf_path': pdf_rel,
        'data_emissao': today.isoformat(),
        'valida_ate': (today + timedelta(days=90)).isoformat()
    }
