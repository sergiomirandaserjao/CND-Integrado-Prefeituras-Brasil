const db = require('../api/db');
const path = require('path');
const fs = require('fs');

const POLL_INTERVAL = 3000;
async function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

async function processJob(job){
  const { id, cnpj, prefeitura } = job;
  let bot;
  switch((prefeitura||'').toLowerCase()){
    case 'sao_paulo': bot = require('./bots/saoPauloBot'); break;
    case 'curitiba': bot = require('./bots/curitibaBot'); break;
    case 'porto_alegre': bot = require('./bots/portoAlegreBot'); break;
    default:
      db.run('UPDATE consultas SET status=?, status_msg=? WHERE id=?', ['unsupported', 'Prefeitura não suportada', id]);
      return;
  }

  try{
    const result = await bot.fetchCND(cnpj);
    if (result.status === 'captcha') {
      const captDir = path.join(__dirname, '..', 'api', 'storage', 'captchas');
      if (!fs.existsSync(captDir)) fs.mkdirSync(captDir, { recursive: true });
      const file = path.join(captDir, `captcha_${id}.png`);
      fs.writeFileSync(file, result.captcha_buffer);
      db.run('UPDATE consultas SET status=?, status_msg=?, captcha_img=? WHERE id=?', ['captcha', result.message||'captcha', file, id]);
      return;
    }
    const pdfDir = path.join(__dirname, '..', 'api', 'storage', 'pdfs');
    if (!fs.existsSync(pdfDir)) fs.mkdirSync(pdfDir, { recursive: true });
    const pdfPath = path.join(pdfDir, `cnd_${id}_${cnpj}.pdf`);
    fs.writeFileSync(pdfPath, result.pdf_buffer);
    db.run('UPDATE consultas SET status=?, status_msg=?, pdf_path=? WHERE id=?', ['done', 'OK', pdfPath, id]);
  }catch(e){
    db.run('UPDATE consultas SET status=?, status_msg=? WHERE id=?', ['error', String(e), id]);
  }
}

async function poll(){
  while(true){
    db.all('SELECT * FROM consultas WHERE status = ? LIMIT 5', ['pending'], async (err, rows) => {
      if (err) { console.error('DB poll error', err); return; }
      for (const r of rows){
        db.run('UPDATE consultas SET status = ? WHERE id = ?', ['processing', r.id]);
        await processJob(r);
      }
    });
    await sleep(POLL_INTERVAL);
  }
}

poll();
