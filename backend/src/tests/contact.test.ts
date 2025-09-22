import request from 'supertest';
import app from '../server';

describe('Contact API', () => {
  it('POST /api/contact should accept valid contact data', async () => {
    const contactData = {
      name: 'Test User',
      email: 'test@example.com',
      message: 'This is a test message with more than 10 characters',
    };

    const response = await request(app)
      .post('/api/contact')
      .send(contactData)
      .expect(200);

    expect(response.body).toHaveProperty('ok', true);
  });

  it('POST /api/contact should reject invalid email', async () => {
    const contactData = {
      name: 'Test User',
      email: 'invalid-email',
      message: 'This is a test message with more than 10 characters',
    };

    const response = await request(app)
      .post('/api/contact')
      .send(contactData)
      .expect(400);

    expect(response.body).toHaveProperty('ok', false);
    expect(response.body).toHaveProperty('error');
  });

  it('POST /api/contact should reject short message', async () => {
    const contactData = {
      name: 'Test User',
      email: 'test@example.com',
      message: 'Short',
    };

    const response = await request(app)
      .post('/api/contact')
      .send(contactData)
      .expect(400);

    expect(response.body).toHaveProperty('ok', false);
    expect(response.body).toHaveProperty('error');
  });

  it('POST /api/contact should work without name', async () => {
    const contactData = {
      email: 'test@example.com',
      message: 'This is a test message with more than 10 characters',
    };

    const response = await request(app)
      .post('/api/contact')
      .send(contactData)
      .expect(200);

    expect(response.body).toHaveProperty('ok', true);
  });
});
