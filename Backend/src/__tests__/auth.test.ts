import request from 'supertest';
import app from '../index';
import { UserService } from '../services/UserService';
import { generateToken } from '../utils/jwt';

// Mock the UserService
jest.mock('../services/UserService');
jest.mock('../utils/jwt');

const mockUserService = UserService as jest.Mocked<typeof UserService>;
const mockGenerateToken = generateToken as jest.MockedFunction<typeof generateToken>;

describe('Auth Routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe'
      };

      const mockUser = {
        id: '123',
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        isAdmin: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      mockUserService.findByEmail.mockResolvedValue(null);
      mockUserService.createUser.mockResolvedValue(mockUser);
      mockGenerateToken.mockReturnValue('fake-jwt-token');

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData)
        .expect(201);

      expect(response.body).toEqual({
        status: 'success',
        message: 'User registered successfully',
        data: {
          user: mockUser,
          token: 'fake-jwt-token'
        }
      });
    });

    it('should return 409 if user already exists', async () => {
      const userData = {
        email: 'existing@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe'
      };

      const existingUser = {
        id: '123',
        email: userData.email,
        password: 'hashed-password',
        firstName: userData.firstName,
        lastName: userData.lastName,
        isAdmin: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      mockUserService.findByEmail.mockResolvedValue(existingUser);

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData)
        .expect(409);

      expect(response.body.message).toBe('User with this email already exists');
    });

    it('should return 400 for invalid data', async () => {
      const invalidData = {
        email: 'invalid-email',
        password: '123', // too short
        firstName: '',
        lastName: 'Doe'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(invalidData)
        .expect(400);

      expect(response.body.status).toBe('error');
    });
  });

  describe('POST /api/auth/login', () => {
    it('should login successfully with valid credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123'
      };

      const mockUser = {
        id: '123',
        email: loginData.email,
        password: 'hashed-password',
        firstName: 'John',
        lastName: 'Doe',
        isAdmin: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      mockUserService.findByEmail.mockResolvedValue(mockUser);
      mockUserService.validatePassword.mockResolvedValue(true);
      mockGenerateToken.mockReturnValue('fake-jwt-token');

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData)
        .expect(200);

      expect(response.body).toEqual({
        status: 'success',
        message: 'Login successful',
        data: {
          user: {
            id: mockUser.id,
            email: mockUser.email,
            firstName: mockUser.firstName,
            lastName: mockUser.lastName,
            isAdmin: mockUser.isAdmin,
            createdAt: mockUser.createdAt,
            updatedAt: mockUser.updatedAt
          },
          token: 'fake-jwt-token'
        }
      });
    });

    it('should return 401 for invalid credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'wrongpassword'
      };

      mockUserService.findByEmail.mockResolvedValue(null);

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData)
        .expect(401);

      expect(response.body.message).toBe('Invalid email or password');
    });
  });
});