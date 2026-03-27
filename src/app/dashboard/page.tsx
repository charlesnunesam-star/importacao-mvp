import Link from 'next/link';

export default function DashboardPage() {
  return (
    <main className="container" style={{display:'grid', gap:16}}>
      <h1 style={{fontSize:36, margin:0}}>Dashboard</h1>
      <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
        <Link href="/simulacoes" className="btn">Simulações</Link>
        <Link href="/simulacoes/nova" className="btn btn-primary">Nova simulação</Link>
      </div>
    </main>
  );
}
