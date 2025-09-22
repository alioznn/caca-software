import request from 'supertest';
import app from '../server';

describe('Status API', () => {
  it('GET /api/status should return status with ok: true', async () => {
    const response = await request(app)
      .get('/api/status')
      .expect(200);

    expect(response.body).toHaveProperty('ok', true);
    expect(response.body).toHaveProperty('service', 'caca-backend');
    expect(response.body).toHaveProperty('time');
    expect(typeof response.body.time).toBe('string');
  });

  it('GET /health should return health status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);

    expect(response.body).toHaveProperty('status', 'OK');
    expect(response.body).toHaveProperty('service', 'caca-backend');
    expect(response.body).toHaveProperty('timestamp');
  });
});
