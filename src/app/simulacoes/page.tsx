'use client';

import { useEffect, useState } from 'react';

export default function SimulacoesPage() {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/simulacoes').then((r) => r.json()).then((json) => setRows(json.data || []));
  }, []);

  return (
    <main className="container" style={{display:'grid', gap:16}}>
      <h1 style={{fontSize:36, margin:0}}>Simulações</h1>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>DI</th>
              <th>Modal</th>
              <th className="right">Custo</th>
              <th className="right">Margem</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.numberDi || '-'}</td>
                <td>{row.modal || '-'}</td>
                <td className="right">{row.result ? Number(row.result.totalCost).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '-'}</td>
                <td className="right">{row.result ? Number(row.result.totalMargin).toLocaleString('pt-BR', { style: 'percent', minimumFractionDigits: 2 }) : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
