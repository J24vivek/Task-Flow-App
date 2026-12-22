require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
process.env.MONGO_URI = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/todoapp_test';

const databaseName = decodeURIComponent(new URL(process.env.MONGO_URI).pathname.slice(1));
if (!/(?:^|[_-])test$/i.test(databaseName)) {
  throw new Error('TEST_MONGO_URI must target a database with a test-only name ending in "test"');
}

const request = require('supertest');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const app = require('../app');

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  if (mongoose.connection.readyState === 1) {
    try {
      await mongoose.connection.db.dropDatabase();
    } finally {
      await mongoose.connection.close();
    }
  }
});

describe('Auth', () => {
  test('registers a new user and returns a token', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'password123'
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  test('rejects register when fields are missing', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'x@x.com' });

    expect(res.statusCode).toBe(400);
  });

});

describe('Tasks', () => {
  test('uses security headers and returns JSON for unknown routes', async () => {
    const root = await request(app).get('/');
    const missing = await request(app).get('/not-a-route');

    expect(root.headers['x-content-type-options']).toBe('nosniff');
    expect(missing.statusCode).toBe(404);
    expect(missing.body.message).toBe('Route not found');
  });

  test('rejects task list request without a token', async () => {
    const res = await request(app).get('/api/tasks');

    expect(res.statusCode).toBe(401);
  });

  test('returns user-wide task statistics and a seven-day trend', async () => {
    const registration = await request(app).post('/api/auth/register').send({
      name: 'Stats User',
      email: `stats${Date.now()}@example.com`,
      password: 'password123'
    });
    expect(registration.statusCode).toBe(201);

    const authorization = { Authorization: `Bearer ${registration.body.token}` };
    const completed = await request(app)
      .post('/api/tasks')
      .set(authorization)
      .send({ title: 'Completed task', priority: 'high' });
    expect(completed.statusCode).toBe(201);

    const completion = await request(app)
      .put(`/api/tasks/${completed.body._id}`)
      .set(authorization)
      .send({ completed: true });
    expect(completion.statusCode).toBe(200);

    const pending = await request(app)
      .post('/api/tasks')
      .set(authorization)
      .send({
        title: 'Overdue task',
        priority: 'low',
        dueDate: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      });
    expect(pending.statusCode).toBe(201);

    const stats = await request(app)
      .get('/api/tasks/stats/summary?priority=high')
      .set(authorization);

    expect(stats.statusCode).toBe(200);
    expect(stats.body).toMatchObject({
      completed: 1,
      pending: 1,
      overdue: 1,
      total: 2
    });
    expect(stats.body.trend).toHaveLength(7);
    expect(stats.body.trend.reduce((total, day) => total + day.completed, 0)).toBe(1);
    const today = new Date();
    const todayLabel = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    expect(stats.body.trend[6].date).toBe(todayLabel);
  });
});

describe('Authentication rate limiting', () => {
  test('limits repeated authentication attempts', async () => {
    const responses = [];
    for (let i = 0; i < 25; i++) {
      responses.push(await request(app).post('/api/auth/login').send({}));
    }

    expect(responses.some((res) => res.statusCode === 429)).toBe(true);
    expect(responses[responses.length - 1].body.message).toBe('Too many attempts, please try again later');
  });
});
