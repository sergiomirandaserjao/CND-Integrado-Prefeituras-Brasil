import React, { useState } from 'react';

export default function ConsultaCND() {
  const [cnpj, setCnpj] = useState('');
  const [cidade, setCidade] = useState('sao_paulo');
  const [resultado, setResultado] = useState(null);

  const consultar = async () => {
    try {
      const resp = await fetch(`http://localhost:3001/api/cnd/${cidade}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cnpj })
      });
      const data = await resp.json();
      setResultado(data);
    } catch (err) {
      console.error(err);
      alert('Erro ao consultar CND');
    }
  };

  const baixarPDF = () => {
    if (resultado?.pdf_url) {
      window.open(resultado.pdf_url, '_blank');
    }
  };

  return (
    <div>
      <h2>Consulta CND</h2>
      <select value={cidade} onChange={e => setCidade(e.target.value)}>
        <option value="sao_paulo">São Paulo</option>
        <option value="curitiba">Curitiba</option>
        <option value="porto_alegre">Porto Alegre</option>
      </select>
      <input
        type="text"
        placeholder="CNPJ"
        value={cnpj}
        onChange={e => setCnpj(e.target.value)}
      />
      <button onClick={consultar}>Consultar</button>

      {resultado && (
        <div>
          <p>Status: {resultado.status}</p>
          <button onClick={baixarPDF} disabled={!resultado.pdf_url}>
            Baixar PDF
          </button>
        </div>
      )}
    </div>
  );
}
