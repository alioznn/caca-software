import request from 'supertest';
import app from '../server';

describe('Features API', () => {
  it('GET /api/features should return features array', async () => {
    const response = await request(app)
      .get('/api/features')
      .expect(200);

    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toHaveProperty('id');
    expect(response.body[0]).toHaveProperty('title');
    expect(response.body[0]).toHaveProperty('desc');
  });

  it('GET /api/features should return features with correct structure', async () => {
    const response = await request(app)
      .get('/api/features')
      .expect(200);

    const feature = response.body[0];
    expect(typeof feature.id).toBe('number');
    expect(typeof feature.title).toBe('string');
    expect(typeof feature.desc).toBe('string');
  });
});
