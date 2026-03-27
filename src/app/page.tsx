import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="container" style={{minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div style={{textAlign:'center'}}>
        <h1 style={{fontSize:40, marginBottom:12}}>Simulador de Importação</h1>
        <p style={{color:'#475569', marginBottom:20}}>Boilerplate inicial da versão MVP.</p>
        <div style={{display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap'}}>
          <Link className="btn btn-primary" href="/login">Entrar</Link>
          <Link className="btn" href="/simulacoes/nova">Nova simulação</Link>
        </div>
      </div>
    </main>
  );
}
