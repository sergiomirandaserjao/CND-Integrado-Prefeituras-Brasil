const express = require('express');
const router = express.Router();
const path = require('path');
const db = require('../db');
const bots = {
  'sao_paulo': require('../bots/saoPauloBot'),
  'curitiba': require('../bots/curitibaBot'),
  'porto_alegre': require('../bots/portoAlegreBot')
};

// POST /api/cnd/:cidade
router.post('/cnd/:cidade', async (req, res) => {
  const cidade = req.params.cidade;
  const { cnpj, inscricao } = req.body || {};

  if (!cnpj) return res.status(400).json({ error: 'CNPJ é obrigatório' });

  const bot = bots[cidade];
  if (!bot) return res.status(404).json({ error: 'Cidade não suportada' });

  try {
    // run bot (simulated)
    const result = await bot.fetchCND(cnpj, inscricao);

    // insert into DB
    const stmt = db.prepare(`INSERT INTO consultas (cidade, cnpj, status, pdf_path, data_emissao, valida_ate) VALUES (?,?,?,?,?,?)`);
    stmt.run(cidade, cnpj, result.status, result.pdf_path, result.data_emissao, result.valida_ate, function(err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'DB error' });
      }
      const id = this.lastID;
      const pdf_url = result.pdf_path ? `http://localhost:3001/api/download/${id}` : null;
      return res.json({ id, status: result.status, pdf_url });
    });
    stmt.finalize();
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Erro interno' });
  }
});

// GET /api/status/:id
router.get('/status/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM consultas WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    if (!row) return res.status(404).json({ error: 'Consulta não encontrada' });
    res.json(row);
  });
});

// GET /api/download/:id
router.get('/download/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM consultas WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    if (!row) return res.status(404).json({ error: 'Consulta não encontrada' });
    if (!row.pdf_path) return res.status(404).json({ error: 'PDF não disponível' });
    const pdfFull = path.join(__dirname, '..', row.pdf_path);
    res.download(pdfFull, (err) => {
      if (err) {
        console.error('Erro ao enviar PDF', err);
        res.status(500).send('Erro ao baixar PDF');
      }
    });
  });
});

// GET /api/logs
router.get('/logs', (req, res) => {
  db.all('SELECT * FROM consultas ORDER BY created_at DESC LIMIT 500', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json(rows);
  });
});

module.exports = router;
