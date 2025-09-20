import request from 'supertest';
import app from '../index';
import { SweetService } from '../services/SweetService';
import jwt from 'jsonwebtoken';

// Mock the SweetService
jest.mock('../services/SweetService');

const mockSweetService = SweetService as jest.Mocked<typeof SweetService>;

// Mock JWT for authentication
jest.mock('jsonwebtoken');
const mockJwt = jwt as jest.Mocked<typeof jwt>;

describe('Sweet Routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    // Mock JWT verification for authenticated routes
    mockJwt.verify.mockImplementation((token, secret, callback: any) => {
      if (typeof callback === 'function') {
        callback(null, { id: '123', email: 'test@example.com', isAdmin: false });
      }
      return { id: '123', email: 'test@example.com', isAdmin: false };
    });
  });

  const validToken = 'Bearer valid-jwt-token';
  const adminToken = 'Bearer admin-jwt-token';

  describe('POST /api/sweets', () => {
    it('should create a new sweet successfully', async () => {
      const sweetData = {
        name: 'Chocolate Fudge',
        category: 'Chocolate',
        price: 5.99,
        quantity: 50,
        description: 'Delicious chocolate fudge'
      };

      const mockSweet = {
        id: '123',
        ...sweetData,
        imageUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      mockSweetService.createSweet.mockResolvedValue(mockSweet);

      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', validToken)
        .send(sweetData)
        .expect(201);

      expect(response.body).toEqual({
        status: 'success',
        message: 'Sweet created successfully',
        data: {
          sweet: mockSweet
        }
      });
    });

    it('should return 401 without authentication', async () => {
      const sweetData = {
        name: 'Chocolate Fudge',
        category: 'Chocolate',
        price: 5.99,
        quantity: 50
      };

      await request(app)
        .post('/api/sweets')
        .send(sweetData)
        .expect(401);
    });
  });

  describe('GET /api/sweets', () => {
    it('should get all sweets successfully', async () => {
      const mockSweets = [
        {
          id: '1',
          name: 'Chocolate Fudge',
          category: 'Chocolate',
          price: 5.99,
          quantity: 50,
          description: 'Delicious chocolate fudge',
          imageUrl: undefined,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      mockSweetService.getAllSweets.mockResolvedValue(mockSweets);

      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', validToken)
        .expect(200);

      expect(response.body).toEqual({
        status: 'success',
        data: {
          sweets: mockSweets,
          count: mockSweets.length
        }
      });
    });
  });

  describe('GET /api/sweets/search', () => {
    it('should search sweets successfully', async () => {
      const mockSweets = [
        {
          id: '1',
          name: 'Chocolate Fudge',
          category: 'Chocolate',
          price: 5.99,
          quantity: 50,
          description: 'Delicious chocolate fudge',
          imageUrl: undefined,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      mockSweetService.searchSweets.mockResolvedValue(mockSweets);

      const response = await request(app)
        .get('/api/sweets/search')
        .query({ name: 'Chocolate', minPrice: 5, maxPrice: 10 })
        .set('Authorization', validToken)
        .expect(200);

      expect(response.body).toEqual({
        status: 'success',
        data: {
          sweets: mockSweets,
          count: mockSweets.length
        }
      });
    });
  });

  describe('POST /api/sweets/:id/purchase', () => {
    it('should purchase sweet successfully', async () => {
      const sweetId = '123';
      const purchaseData = { quantity: 2 };
      
      const mockSweet = {
        id: sweetId,
        name: 'Chocolate Fudge',
        category: 'Chocolate',
        price: 5.99,
        quantity: 48, // reduced quantity
        description: 'Delicious chocolate fudge',
        imageUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      mockSweetService.purchaseSweet.mockResolvedValue(mockSweet);

      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', validToken)
        .send(purchaseData)
        .expect(200);

      expect(response.body).toEqual({
        status: 'success',
        message: 'Purchase completed successfully',
        data: {
          sweet: mockSweet
        }
      });
    });

    it('should return 400 when insufficient quantity', async () => {
      const sweetId = '123';
      const purchaseData = { quantity: 100 };

      mockSweetService.purchaseSweet.mockRejectedValue(new Error('Insufficient quantity in stock'));

      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', validToken)
        .send(purchaseData)
        .expect(400);

      expect(response.body.message).toBe('Insufficient quantity in stock');
    });
  });

  describe('POST /api/sweets/:id/restock', () => {
    it('should restock sweet successfully with admin token', async () => {
      // Mock admin user for this test
      mockJwt.verify.mockImplementation((token, secret, callback: any) => {
        if (typeof callback === 'function') {
          callback(null, { id: '123', email: 'admin@example.com', isAdmin: true });
        }
        return { id: '123', email: 'admin@example.com', isAdmin: true };
      });

      const sweetId = '123';
      const restockData = { quantity: 25 };
      
      const mockSweet = {
        id: sweetId,
        name: 'Chocolate Fudge',
        category: 'Chocolate',
        price: 5.99,
        quantity: 75, // increased quantity
        description: 'Delicious chocolate fudge',
        imageUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      mockSweetService.restockSweet.mockResolvedValue(mockSweet);

      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', adminToken)
        .send(restockData)
        .expect(200);

      expect(response.body).toEqual({
        status: 'success',
        message: 'Sweet restocked successfully',
        data: {
          sweet: mockSweet
        }
      });
    });

    it('should return 403 for non-admin user', async () => {
      const sweetId = '123';
      const restockData = { quantity: 25 };

      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', validToken)
        .send(restockData)
        .expect(403);

      expect(response.body.message).toBe('Admin access required');
    });
  });
});