CND Node API (Express + SQLite)
===============================

Quick start:

1) Install dependencies:
   npm install

2) Run in development (auto-restart):
   npm run dev

3) Or run:
   npm start

API Endpoints:
- POST /api/cnd/:cidade
    Body: { "cnpj": "12345678000199", "inscricao": "..." }
    Creates a consulta, runs a simulated bot, returns { id, status, pdf_url }

- GET /api/status/:id
    Returns the stored record for the consulta.

- GET /api/download/:id
    Downloads the generated PDF (if exists).

- GET /api/logs
    Returns recent consultas.

Notes:
- Server listens on port 3001.
- PDF files are stored in the /pdfs folder (dummy PDFs created by bots).
- This is a skeleton with simulated bots. Replace bot logic with real crawlers/integrations.
