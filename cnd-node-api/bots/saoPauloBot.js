const fs = require('fs');
const path = require('path');

async function fetchCND(cnpj, inscricao) {
  // simulate processing delay
  await new Promise(r => setTimeout(r, 300));

  const fileName = `pdfs/sao_paulo_${cnpj}.pdf`;
  const fullPath = path.join(__dirname, '..', fileName);

  if (!fs.existsSync(fullPath)) {
    fs.writeFileSync(fullPath, `%PDF-1.4\n% Dummy PDF São Paulo for ${cnpj}\n`);
  }
  const today = new Date().toISOString().split('T')[0];
  const valida = new Date(Date.now() + 1000*60*60*24*180).toISOString().split('T')[0];
  return {
    status: 'success',
    pdf_path: fileName,
    data_emissao: today,
    valida_ate: valida
  };
}

module.exports = { fetchCND };
