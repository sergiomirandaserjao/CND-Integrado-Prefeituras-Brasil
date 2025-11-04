Django CND skeleton project (bots simulated)
===========================================

Quick start:
1) Create virtualenv and install requirements:
   python -m venv .venv
   source .venv/bin/activate   # or .venv\Scripts\activate on Windows
   pip install -r requirements.txt

2) Run migrations and start server:
   python manage.py migrate
   python manage.py runserver 127.0.0.1:8000

Endpoints:
- POST /api/cnd/<cidade>/   -> create consulta and run simulated bot
  body: { "cnpj": "12345678000199", "inscricao": "..." }
  returns: { "id": <id>, "status": "...", "pdf_path": "..." }
- GET /api/status/<id>/     -> consulta details
- GET /api/download/<id>/   -> downloads PDF (if available)
- GET /api/logs/            -> recent consultas

Notes:
- Bots are sync simulated modules in 'bots' package.
- PDFs are in static/pdfs (dummy).
- For production use async workers (Celery) and storage (S3).
