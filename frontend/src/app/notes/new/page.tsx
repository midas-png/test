'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createNote } from '@/lib/api';

export default function NewNotePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('token')) {
      router.replace('/login');
    }
  }, [router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError('');
    setLoading(true);
    try {
      const note = await createNote(title.trim(), content.trim());
      router.replace(`/notes/${note.id}`);
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header style={{ marginBottom: '1.5rem' }}>
        <Link href="/" style={{ color: '#a1a1aa', fontSize: '0.875rem' }}>← Back to notes</Link>
      </header>
      <div className="card">
        <h1 style={{ marginBottom: '1rem' }}>New note</h1>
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
              {loading ? '…' : 'Create'}
            </button>
            <Link href="/" className="btn btn_secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
