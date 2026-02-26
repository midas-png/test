'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { login, register, getMe } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    getMe()
      .then(() => {
        window.location.replace('/');
      })
      .catch(() => {
        setCheckingAuth(false);
      });
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        await register(email, password, name || undefined);
      } else {
        await login(email, password);
      }
      router.replace('/');
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="container" style={{ maxWidth: '400px', paddingTop: '3rem' }}>
        <p style={{ textAlign: 'center', color: '#a1a1aa' }}>Loading…</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: '400px', paddingTop: '3rem' }}>
      <div className="card">
        <h1 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>
          {isRegister ? 'Sign up' : 'Log in'}
        </h1>
        <form onSubmit={submit}>
          {isRegister && (
            <div className="form_group">
              <label htmlFor="name">Name (optional)</label>
              <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
          )}
          <div className="form_group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </div>
          <div className="form_group">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={6} />
            {isRegister && <small style={{ color: '#a1a1aa', fontSize: '0.75rem' }}>At least 6 characters</small>}
          </div>
          {error && <p style={{ color: '#f87171', marginBottom: '0.75rem', fontSize: '0.875rem' }}>{error}</p>}
          <button type="submit" className="btn btn_primary" style={{ width: '100%', marginBottom: '0.75rem' }} disabled={loading}>
            {loading ? '…' : isRegister ? 'Sign up' : 'Log in'}
          </button>
        </form>
        <button type="button" className="btn btn_secondary" style={{ width: '100%' }} onClick={() => { setIsRegister(!isRegister); setError(''); }}>
          {isRegister ? 'Already have an account? Log in' : 'Need an account? Sign up'}
        </button>
      </div>
    </div>
  );
}
