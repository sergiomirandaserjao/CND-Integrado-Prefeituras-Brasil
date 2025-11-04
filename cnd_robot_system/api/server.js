const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());
app.use('/storage', express.static(path.join(__dirname, 'storage')));

app.post('/api/consultar', (req, res) => {
  const { cnpj, prefeitura } = req.body || {};
  if (!cnpj || !prefeitura) return res.status(400).json({ error: 'cnpj and prefeitura required' });

  const stmt = db.prepare('INSERT INTO consultas (cnpj, prefeitura, status) VALUES (?,?,?)');
  stmt.run(cnpj, prefeitura, 'pending', function(err) {
    if (err) return res.status(500).json({ error: 'db error' });
    const id = this.lastID;
    res.json({ id, status: 'pending' });
  });
  stmt.finalize();
});

app.get('/api/status/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM consultas WHERE id = ?', [id], (err,row) => {
    if (err) return res.status(500).json({ error: 'db error' });
    if (!row) return res.status(404).json({ error: 'not found' });
    res.json(row);
  });
});

app.get('/api/download/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM consultas WHERE id = ?', [id], (err,row) => {
    if (err) return res.status(500).json({ error: 'db error' });
    if (!row) return res.status(404).json({ error: 'not found' });
    if (!row.pdf_path) return res.status(404).json({ error: 'pdf not available' });
    const pdfFull = row.pdf_path;
    if (!fs.existsSync(pdfFull)) return res.status(404).json({ error: 'file not found' });
    res.download(pdfFull);
  });
});

app.get('/api/logs', (req, res) => {
  db.all('SELECT * FROM consultas ORDER BY created_at DESC LIMIT 500', [], (err,rows) => {
    if (err) return res.status(500).json({ error: 'db error' });
    res.json(rows);
  });
});

app.listen(PORT, () => console.log(`CND Robot API running on http://localhost:${PORT}`));
