'use client';

import { useState } from 'react';

export default function NovaSimulacaoPage() {
  const [message, setMessage] = useState('');

  async function handleCreate() {
    const payload = {
      currency: 'USD',
      exchangeRemittance: 5.42,
      exchangeDi: 5.51,
      exchangeFreight: 5.68,
      freightValue: 850,
      insuranceValue: 120,
      afrmmValue: 680,
      localExpenses: 2400,
      useNcmTable: true,
      applyIi: true,
      applyIpi: true,
      applyPis: true,
      applyCofins: true,
      applyIcms: true,
      defaultRates: { ii: 0.16, ipi: 0, pis: 0.021, cofins: 0.0965, icms: 0.12 },
      icmsReductionRate: 0,
      items: [
        { description: 'Mini PC', ncmCode: '84715010', quantity: 50, unitForeignCost: 120, saleUnitPrice: 1150 },
        { description: 'Placa de rede', ncmCode: '85176259', quantity: 80, unitForeignCost: 18, saleUnitPrice: 220 }
      ]
    };

    const res = await fetch('/api/simulacoes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    setMessage(res.ok ? 'Simulação criada com sucesso.' : json.message || 'Erro ao criar simulação.');
  }

  return (
    <main className="container" style={{display:'grid', gap:16}}>
      <h1 style={{fontSize:36, margin:0}}>Nova simulação</h1>
      <div className="card" style={{display:'grid', gap:16}}>
        <p>Este é um ponto de partida simples para validar o fluxo.</p>
        <button className="btn btn-primary" onClick={handleCreate}>Criar simulação de teste</button>
        {message ? <div>{message}</div> : null}
      </div>
    </main>
  );
}
