async function fetchCND(cnpj){
  await new Promise(r=>setTimeout(r,300));
  if (cnpj.endsWith('9')) {
    const pngBuf = Buffer.from('PNG-DUMMY', 'utf8');
    return { status: 'captcha', message: 'captcha detected', captcha_buffer: pngBuf };
  }
  const pdfBuf = Buffer.from('%PDF-1.4\n% Dummy SP ' + cnpj);
  return { status: 'ok', pdf_buffer: pdfBuf };
}
module.exports = { fetchCND };
