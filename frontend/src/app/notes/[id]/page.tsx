'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { getNote } from '@/lib/api';

export default function NotePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('token')) {
      router.replace('/login');
      return;
    }
    getNote(id)
      .then((note) => {
        setTitle(note.title);
        setContent(note.content);
      })
      .catch((e) => {
        if (e.message === 'Unauthorized') router.replace('/login');
        else setError(e.message);
      })
      .finally(() => setLoading(false));
  }, [id, router]);

  if (loading) {
    return (
      <div className="container">
        <p style={{ padding: '2rem', textAlign: 'center' }}>Loading…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="card" style={{ color: '#f87171' }}>{error}</div>
        <Link href="/" className="btn btn_secondary" style={{ marginTop: '1rem', display: 'inline-block' }}>Back to notes</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <header style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <Link href="/" style={{ color: '#a1a1aa', fontSize: '0.875rem' }}>← Back to notes</Link>
        <Link href={`/notes/${id}/edit`} className="btn btn_primary" style={{ marginLeft: 'auto' }}>Edit</Link>
      </header>
      <div className="card">
        <h1 style={{ marginBottom: '0.5rem' }}>{title}</h1>
        <p style={{ whiteSpace: 'pre-wrap', color: '#a1a1aa' }}>{content || 'No content'}</p>
      </div>
    </div>
  );
}
