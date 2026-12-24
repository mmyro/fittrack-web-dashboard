import request from 'supertest';
import app from '../src/app';

describe('GET /api/health', () => {
  it('reports the server and database status', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ status: 'ok', db: 'connected' });
  });
});