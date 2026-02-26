'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getNotes, deleteNote, type Note } from '@/lib/api';

export default function HomePage() {
  const router = useRouter();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.replace('/login');
      return;
    }
    getNotes()
      .then(setNotes)
      .catch((e) => {
        if (e.message === 'Unauthorized') router.replace('/login');
        else setError(e.message);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this note?')) return;
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (e) {
      alert((e as Error).message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.replace('/login');
  };

  if (loading) {
    return (
      <div className="container">
        <p style={{ padding: '2rem', textAlign: 'center' }}>Loading…</p>
      </div>
    );
  }

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h1 style={{ fontSize: '1.5rem' }}>My Notes</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link href="/notes/new" className="btn btn_primary">
            New note
          </Link>
          <button type="button" className="btn btn_secondary" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </header>

      {error && (
        <div className="card" style={{ marginBottom: '1rem', color: '#f87171' }}>
          {error}
        </div>
      )}

      {notes.length === 0 && !error && (
        <div className="card" style={{ textAlign: 'center', color: '#a1a1aa' }}>
          No notes yet. <Link href="/notes/new">Create one</Link>.
        </div>
      )}

      <ul style={{ listStyle: 'none' }}>
        {notes.map((note) => (
          <li key={note.id} className="card" style={{ marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <Link href={`/notes/${note.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                  <strong style={{ display: 'block', marginBottom: '0.25rem' }}>{note.title}</strong>
                </Link>
                <p style={{ fontSize: '0.875rem', color: '#a1a1aa', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {note.content || 'No content'}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexShrink: 0 }}>
                <Link href={`/notes/${note.id}/edit`} className="btn btn_secondary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.875rem' }}>
                  Edit
                </Link>
                <button type="button" className="btn btn_danger" style={{ padding: '0.35rem 0.65rem', fontSize: '0.875rem' }} onClick={() => handleDelete(note.id)}>
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
