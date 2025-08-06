import request from 'supertest';
import express from 'express';
import { AuthController } from '../src/controllers/auth.controller';

const app = express();
app.use(express.json());

const controller = new AuthController();
app.post('/api/auth/login', controller.login.bind(controller));

describe('POST /api/auth/login', () => {
  it('should return 401 for invalid credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'nonexistent@example.com', password: 'wrongpass' });

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('message');
  });
});