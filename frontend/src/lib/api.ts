const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const defaultFetchOptions: RequestInit = {
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
};

export async function register(email: string, password: string, name?: string) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    ...defaultFetchOptions,
    body: JSON.stringify({ email, password, name }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Registration failed');
  return data;
}

export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    ...defaultFetchOptions,
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Login failed');
  return data;
}

export async function logout() {
  await fetch(`${API_BASE}/api/auth/logout`, {
    method: 'POST',
    ...defaultFetchOptions,
  });
}

/** Returns current user if authenticated; throws if 401. */
export async function getMe(): Promise<{ user: { id: string; email: string; name: string | null; createdAt: string } }> {
  const res = await fetch(`${API_BASE}/api/auth/me`, defaultFetchOptions);
  if (res.status === 401) throw new Error('Unauthorized');
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Failed to get user');
  return data;
}

export async function getNotes(): Promise<Note[]> {
  const res = await fetch(`${API_BASE}/api/notes`, defaultFetchOptions);
  if (res.status === 401) throw new Error('Unauthorized');
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Failed to fetch notes');
  return data;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export async function getNote(id: string): Promise<Note> {
  const res = await fetch(`${API_BASE}/api/notes/${id}`, defaultFetchOptions);
  if (res.status === 401) throw new Error('Unauthorized');
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Failed to fetch note');
  return data;
}

export async function createNote(title: string, content: string): Promise<Note> {
  const res = await fetch(`${API_BASE}/api/notes`, {
    method: 'POST',
    ...defaultFetchOptions,
    body: JSON.stringify({ title, content }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Failed to create note');
  return data;
}

export async function updateNote(id: string, title: string, content: string): Promise<Note> {
  const res = await fetch(`${API_BASE}/api/notes/${id}`, {
    method: 'PATCH',
    ...defaultFetchOptions,
    body: JSON.stringify({ title, content }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Failed to update note');
  return data;
}

export async function deleteNote(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/notes/${id}`, {
    method: 'DELETE',
    ...defaultFetchOptions,
  });
  if (res.status === 401) throw new Error('Unauthorized');
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Failed to delete note');
  }
}
