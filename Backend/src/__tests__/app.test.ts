import request from 'supertest';
import app from '../index';

// Mock the database module
jest.mock('../config/database', () => ({
  db: {
    select: jest.fn(),
    from: jest.fn(),
    where: jest.fn(),
    insert: jest.fn(),
    update: jest.fn(),
    del: jest.fn(),
    returning: jest.fn(),
    first: jest.fn(),
    limit: jest.fn(),
    offset: jest.fn(),
    orderBy: jest.fn(),
  }
}));

describe('Health Check', () => {
  it('should return health status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);

    expect(response.body).toEqual({
      status: 'OK',
      message: 'Sweet Shop API is running',
      timestamp: expect.any(String)
    });
  });
});

describe('404 Handler', () => {
  it('should return 404 for unknown routes', async () => {
    const response = await request(app)
      .get('/api/unknown')
      .expect(404);

    expect(response.body).toEqual({
      error: 'Not Found',
      message: 'Route /api/unknown not found'
    });
  });
});