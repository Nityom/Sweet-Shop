import { Request, Response, NextFunction } from 'express';
import { SweetService } from '../services/SweetService';
import { 
  createSweetSchema, 
  updateSweetSchema, 
  searchSweetSchema,
  purchaseSchema,
  restockSchema 
} from '../utils/validation';
import { CustomError } from '../middleware/errorHandler';

export class SweetController {
  static async createSweet(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validate request body
      const { error, value } = createSweetSchema.validate(req.body);
      if (error) {
        const customError: CustomError = new Error(error.details[0]?.message || 'Validation error');
        customError.statusCode = 400;
        return next(customError);
      }

      const sweet = await SweetService.createSweet(value);

      res.status(201).json({
        status: 'success',
        message: 'Sweet created successfully',
        data: {
          sweet,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAllSweets(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;

      const sweets = await SweetService.getAllSweets(limit, offset);

      res.status(200).json({
        status: 'success',
        data: {
          sweets,
          count: sweets.length,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async getSweetById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        const customError: CustomError = new Error('Sweet ID is required');
        customError.statusCode = 400;
        return next(customError);
      }

      const sweet = await SweetService.getSweetById(id);
      if (!sweet) {
        const customError: CustomError = new Error('Sweet not found');
        customError.statusCode = 404;
        return next(customError);
      }

      res.status(200).json({
        status: 'success',
        data: {
          sweet,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateSweet(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        const customError: CustomError = new Error('Sweet ID is required');
        customError.statusCode = 400;
        return next(customError);
      }

      // Validate request body
      const { error, value } = updateSweetSchema.validate(req.body);
      if (error) {
        const customError: CustomError = new Error(error.details[0]?.message || 'Validation error');
        customError.statusCode = 400;
        return next(customError);
      }

      const sweet = await SweetService.updateSweet(id, value);
      if (!sweet) {
        const customError: CustomError = new Error('Sweet not found');
        customError.statusCode = 404;
        return next(customError);
      }

      res.status(200).json({
        status: 'success',
        message: 'Sweet updated successfully',
        data: {
          sweet,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteSweet(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        const customError: CustomError = new Error('Sweet ID is required');
        customError.statusCode = 400;
        return next(customError);
      }

      const deleted = await SweetService.deleteSweet(id);
      if (!deleted) {
        const customError: CustomError = new Error('Sweet not found');
        customError.statusCode = 404;
        return next(customError);
      }

      res.status(200).json({
        status: 'success',
        message: 'Sweet deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  static async searchSweets(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validate query parameters
      const { error, value } = searchSweetSchema.validate(req.query);
      if (error) {
        const customError: CustomError = new Error(error.details[0]?.message || 'Validation error');
        customError.statusCode = 400;
        return next(customError);
      }

      const sweets = await SweetService.searchSweets(value);

      res.status(200).json({
        status: 'success',
        data: {
          sweets,
          count: sweets.length,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async purchaseSweet(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        const customError: CustomError = new Error('Sweet ID is required');
        customError.statusCode = 400;
        return next(customError);
      }

      // Validate request body
      const { error, value } = purchaseSchema.validate(req.body);
      if (error) {
        const customError: CustomError = new Error(error.details[0]?.message || 'Validation error');
        customError.statusCode = 400;
        return next(customError);
      }

      const sweet = await SweetService.purchaseSweet(id, value.quantity);
      if (!sweet) {
        const customError: CustomError = new Error('Sweet not found');
        customError.statusCode = 404;
        return next(customError);
      }

      res.status(200).json({
        status: 'success',
        message: 'Purchase completed successfully',
        data: {
          sweet,
        },
      });
    } catch (error) {
      if (error instanceof Error && error.message === 'Insufficient quantity in stock') {
        const customError: CustomError = new Error(error.message);
        customError.statusCode = 400;
        return next(customError);
      }
      next(error);
    }
  }

  static async restockSweet(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        const customError: CustomError = new Error('Sweet ID is required');
        customError.statusCode = 400;
        return next(customError);
      }

      // Validate request body
      const { error, value } = restockSchema.validate(req.body);
      if (error) {
        const customError: CustomError = new Error(error.details[0]?.message || 'Validation error');
        customError.statusCode = 400;
        return next(customError);
      }

      const sweet = await SweetService.restockSweet(id, value.quantity);
      if (!sweet) {
        const customError: CustomError = new Error('Sweet not found');
        customError.statusCode = 404;
        return next(customError);
      }

      res.status(200).json({
        status: 'success',
        message: 'Sweet restocked successfully',
        data: {
          sweet,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}