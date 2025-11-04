async function fetchCND(cnpj){
  await new Promise(r=>setTimeout(r,300));
  const pdfBuf = Buffer.from('%PDF-1.4\n% Dummy Curitiba ' + cnpj);
  return { status: 'ok', pdf_buffer: pdfBuf };
}
module.exports = { fetchCND };
