const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const request = require('supertest');

jest.mock('./models/User', () => ({
  create: jest.fn(),
  findById: jest.fn(),
  findOne: jest.fn()
}));

const User = require('./models/User');
process.env.JWT_SECRET = 'test-jwt-secret';

const app = express();
app.use(express.json());
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const authorization = `Bearer ${jwt.sign({ id: 'user-id' }, process.env.JWT_SECRET)}`;

beforeEach(() => {
  jest.resetAllMocks();
});

describe('authentication and user routes', () => {
  test('rejects invalid registration fields without querying the database', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ name: '  ', email: 'not-an-email', password: '123' });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Name is required');
    expect(response.body.errors.map((error) => error.path)).toEqual([
      'name',
      'email',
      'password'
    ]);
    expect(User.findOne).not.toHaveBeenCalled();
    expect(User.create).not.toHaveBeenCalled();
  });

  test('trims and normalizes valid registration fields', async () => {
    User.findOne.mockResolvedValue(null);
    User.create.mockImplementation(async (user) => ({ _id: 'user-id', ...user }));

    const response = await request(app)
      .post('/api/auth/register')
      .send({
        name: '  Test User  ',
        email: '  TEST.USER@EXAMPLE.COM  ',
        password: 'correct-password'
      });

    expect(response.status).toBe(201);
    expect(User.findOne).toHaveBeenCalledWith({ email: 'test.user@example.com' });
    const [createdUser] = User.create.mock.calls[0];
    expect(createdUser).toMatchObject({
      name: 'Test User',
      email: 'test.user@example.com'
    });
    await expect(bcrypt.compare('correct-password', createdUser.password)).resolves.toBe(true);
    expect(response.body.token).toEqual(expect.any(String));
  });

  test('forwards auth route failures to error middleware', async () => {
    User.findOne.mockRejectedValue(new Error('Database failure'));

    const registration = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test User', email: 'test@example.com', password: 'password123' });
    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password123' });

    expect(registration.status).toBe(500);
    expect(registration.body.message).toBe('Database failure');
    expect(login.status).toBe(500);
    expect(login.body.message).toBe('Database failure');
  });

  test('forwards profile and password failures to error middleware', async () => {
    const error = new Error('Database failure');
    User.findById.mockReturnValue({ select: jest.fn().mockRejectedValue(error) });

    const profile = await request(app)
      .get('/api/users/me')
      .set('Authorization', authorization);

    User.findById.mockRejectedValue(error);
    const update = await request(app)
      .put('/api/users/me')
      .set('Authorization', authorization)
      .send({ name: 'Updated User' });
    const password = await request(app)
      .put('/api/users/me/password')
      .set('Authorization', authorization)
      .send({ currentPassword: 'old-password', newPassword: 'new-password' });

    expect(profile.status).toBe(500);
    expect(profile.body.message).toBe('Database failure');
    expect(update.status).toBe(500);
    expect(update.body.message).toBe('Database failure');
    expect(password.status).toBe(500);
    expect(password.body.message).toBe('Database failure');
  });
});
