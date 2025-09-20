import Joi from 'joi';

export const registerSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'any.required': 'Password is required',
  }),
  firstName: Joi.string().trim().min(1).required().messages({
    'string.min': 'First name cannot be empty',
    'any.required': 'First name is required',
  }),
  lastName: Joi.string().trim().min(1).required().messages({
    'string.min': 'Last name cannot be empty',
    'any.required': 'Last name is required',
  }),
});



export const createSweetSchema = Joi.object({
  name: Joi.string().trim().min(1).required().messages({
    'string.min': 'Sweet name cannot be empty',
    'any.required': 'Sweet name is required',
  }),
  category: Joi.string().trim().min(1).required().messages({
    'string.min': 'Category cannot be empty',
    'any.required': 'Category is required',
  }),
  price: Joi.number().positive().precision(2).required().messages({
    'number.positive': 'Price must be a positive number',
    'any.required': 'Price is required',
  }),
  quantity: Joi.number().integer().min(0).required().messages({
    'number.integer': 'Quantity must be an integer',
    'number.min': 'Quantity cannot be negative',
    'any.required': 'Quantity is required',
  }),
  description: Joi.string().trim().optional(),
  imageUrl: Joi.string().uri().optional().messages({
    'string.uri': 'Image URL must be a valid URL',
  }),
});

export const updateSweetSchema = Joi.object({
  name: Joi.string().trim().min(1).optional(),
  category: Joi.string().trim().min(1).optional(),
  price: Joi.number().positive().precision(2).optional(),
  quantity: Joi.number().integer().min(0).optional(),
  description: Joi.string().trim().optional(),
  imageUrl: Joi.string().uri().optional(),
});

export const searchSweetSchema = Joi.object({
  name: Joi.string().trim().optional(),
  category: Joi.string().trim().optional(),
  minPrice: Joi.number().positive().optional(),
  maxPrice: Joi.number().positive().optional(),
  limit: Joi.number().integer().min(1).max(100).optional(),
  offset: Joi.number().integer().min(0).optional(),
});

export const purchaseSchema = Joi.object({
  quantity: Joi.number().integer().min(1).required().messages({
    'number.integer': 'Quantity must be an integer',
    'number.min': 'Quantity must be at least 1',
    'any.required': 'Quantity is required',
  }),
});

export const restockSchema = Joi.object({
  quantity: Joi.number().integer().min(1).required().messages({
    'number.integer': 'Quantity must be an integer',
    'number.min': 'Quantity must be at least 1',
    'any.required': 'Quantity is required',
  }),
});