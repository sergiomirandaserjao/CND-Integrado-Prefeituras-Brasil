const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbFile = path.join(__dirname, 'cnd_robot.sqlite3');
const db = new sqlite3.Database(dbFile);
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS consultas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cnpj TEXT,
    prefeitura TEXT,
    status TEXT,
    status_msg TEXT,
    pdf_path TEXT,
    captcha_img TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});
module.exports = db;
