import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/UserService';
import { registerSchema } from '../utils/validation';
import { generateToken } from '../utils/jwt';
import { CustomError } from '../middleware/errorHandler';

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validate request body
      const { error, value } = registerSchema.validate(req.body);
      if (error) {
        const customError: CustomError = new Error(error.details[0]?.message || 'Validation error');
        customError.statusCode = 400;
        return next(customError);
      }

      const { email, password, firstName, lastName } = value;

      // Check if user already exists
      const existingUser = await UserService.findByEmail(email);
      if (existingUser) {
        const customError: CustomError = new Error('User with this email already exists');
        customError.statusCode = 409;
        return next(customError);
      }

      // Create new user
      const user = await UserService.createUser({
        email,
        password,
        firstName,
        lastName,
      });

      // Generate JWT token
      const token = generateToken({
        id: user.id,
        email: user.email,
        isAdmin: user.isAdmin,
      });

      res.status(201).json({
        status: 'success',
        message: 'User registered successfully',
        data: {
          user,
          token,
        },
      });
    } catch (error) {
      next(error);
    }
  }



  static async getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // User info is already available from auth middleware
      const authReq = req as any; // Type assertion for authenticated request
      const userId = authReq.user.id;

      const user = await UserService.findById(userId);
      if (!user) {
        const customError: CustomError = new Error('User not found');
        customError.statusCode = 404;
        return next(customError);
      }

      res.status(200).json({
        status: 'success',
        data: {
          user,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}