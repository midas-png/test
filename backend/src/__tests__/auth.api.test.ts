import 'dotenv/config';
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../index';

describe('POST /api/auth/register', () => {
  it('returns 201 and user + token when registration succeeds', async () => {
    const email = `test-${Date.now()}@example.com`;
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email, password: 'password123', name: 'Test User' })
      .expect(201);

    expect(res.body).toHaveProperty('user');
    expect(res.body.user).toMatchObject({ email, name: 'Test User' });
    expect(res.body.user).toHaveProperty('id');
    expect(res.body).toHaveProperty('token');
    expect(typeof res.body.token).toBe('string');
    expect(res.headers['set-cookie']).toBeDefined();
    expect(res.headers['set-cookie']?.some((c: string) => c.includes('token='))).toBe(true);
  });

  it('returns 409 when email already exists', async () => {
    const email = `dup-${Date.now()}@example.com`;
    await request(app).post('/api/auth/register').send({ email, password: 'pass123' }).expect(201);
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email, password: 'other' })
      .expect(409);
    expect(res.body.error).toContain('already exists');
  });

  it('returns 400 when validation fails', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'not-an-email', password: 'short' })
      .expect(400);
    expect(res.body.error).toBe('Validation failed');
  });
});
