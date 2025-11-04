from django.db import models

class ConsultaCND(models.Model):
    cidade = models.CharField(max_length=50)
    cnpj = models.CharField(max_length=20)
    inscricao = models.CharField(max_length=50, null=True, blank=True)
    status = models.CharField(max_length=30, default='pending')
    pdf_path = models.CharField(max_length=255, null=True, blank=True)
    data_emissao = models.DateField(null=True, blank=True)
    valida_ate = models.DateField(null=True, blank=True)
    data_consulta = models.DateTimeField(auto_now_add=True)

    def as_dict(self):
        return {
            'id': self.id,
            'cidade': self.cidade,
            'cnpj': self.cnpj,
            'inscricao': self.inscricao,
            'status': self.status,
            'pdf_path': self.pdf_path,
            'data_emissao': self.data_emissao.isoformat() if self.data_emissao else None,
            'valida_ate': self.valida_ate.isoformat() if self.valida_ate else None,
            'data_consulta': self.data_consulta.isoformat(),
        }
