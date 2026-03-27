'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@empresa.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
      callbackUrl: '/dashboard',
    });
    if (!result || result.error) {
      setError('Credenciais inválidas.');
      return;
    }
    window.location.href = '/dashboard';
  }

  return (
    <main className="container" style={{minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center'}}>
      <form onSubmit={handleSubmit} className="card" style={{width:'100%', maxWidth:420, display:'grid', gap:16}}>
        <h1 style={{fontSize:32, margin:0}}>Entrar</h1>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error ? <div style={{fontSize:14, color:'#dc2626'}}>{error}</div> : null}
        <button className="btn btn-primary" type="submit">Entrar</button>
      </form>
    </main>
  );
}
