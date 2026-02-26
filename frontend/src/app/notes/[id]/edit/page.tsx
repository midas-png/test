'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { getNote, updateNote } from '@/lib/api';

export default function EditNotePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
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
      .finally(() => setFetchLoading(false));
  }, [id, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError('');
    setLoading(true);
    try {
      await updateNote(id, title.trim(), content.trim());
      router.replace(`/notes/${id}`);
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="container">
        <p style={{ padding: '2rem', textAlign: 'center' }}>Loading…</p>
      </div>
    );
  }

  if (error && !title) {
    return (
      <div className="container">
        <div className="card" style={{ color: '#f87171' }}>{error}</div>
        <Link href="/" className="btn btn_secondary" style={{ marginTop: '1rem', display: 'inline-block' }}>Back to notes</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <header style={{ marginBottom: '1.5rem' }}>
        <Link href={`/notes/${id}`} style={{ color: '#a1a1aa', fontSize: '0.875rem' }}>← Back to note</Link>
      </header>
      <div className="card">
        <h1 style={{ marginBottom: '1rem' }}>Edit note</h1>
        <form onSubmit={submit}>
          <div className="form_group">
            <label htmlFor="title">Title</label>
            <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Note title" />
          </div>
          <div className="form_group">
            <label htmlFor="content">Content</label>
            <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your note…" />
          </div>
          {error && <p style={{ color: '#f87171', marginBottom: '0.75rem', fontSize: '0.875rem' }}>{error}</p>}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn btn_primary" disabled={loading}>
              {loading ? '…' : 'Save'}
            </button>
            <Link href={`/notes/${id}`} className="btn btn_secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
