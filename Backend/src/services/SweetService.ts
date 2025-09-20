import { localStorage } from '../storage/localStorage';
import { Sweet, CreateSweetInput, UpdateSweetInput, SearchSweetQuery } from '../models/Sweet';

export class SweetService {
  static async createSweet(input: CreateSweetInput): Promise<Sweet> {
    return localStorage.addSweet(input);
  }

  static async getAllSweets(limit = 50, offset = 0): Promise<Sweet[]> {
    const allSweets = localStorage.getSweets();
    
    // Sort by creation date (newest first)
    const sortedSweets = allSweets.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    
    // Apply pagination
    return sortedSweets.slice(offset, offset + limit);
  }

  static async getSweetById(id: string): Promise<Sweet | null> {
    return localStorage.findSweetById(id);
  }

  static async updateSweet(id: string, input: UpdateSweetInput): Promise<Sweet | null> {
    return localStorage.updateSweet(id, input);
  }

  static async deleteSweet(id: string): Promise<boolean> {
    return localStorage.deleteSweet(id);
  }

  static async searchSweets(query: SearchSweetQuery): Promise<Sweet[]> {
    let sweets = localStorage.getSweets();

    // Apply filters
    if (query.name) {
      const nameQuery = query.name.toLowerCase();
      sweets = sweets.filter(sweet => 
        sweet.name.toLowerCase().includes(nameQuery)
      );
    }

    if (query.category) {
      const categoryQuery = query.category.toLowerCase();
      sweets = sweets.filter(sweet => 
        sweet.category.toLowerCase().includes(categoryQuery)
      );
    }

    if (query.minPrice !== undefined) {
      sweets = sweets.filter(sweet => sweet.price >= query.minPrice!);
    }

    if (query.maxPrice !== undefined) {
      sweets = sweets.filter(sweet => sweet.price <= query.maxPrice!);
    }

    // Sort by creation date (newest first)
    sweets = sweets.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    // Apply pagination
    const limit = query.limit || 50;
    const offset = query.offset || 0;
    
    return sweets.slice(offset, offset + limit);
  }

  static async purchaseSweet(id: string, quantity: number): Promise<Sweet | null> {
    const sweet = localStorage.findSweetById(id);
    
    if (!sweet) return null;
    
    if (sweet.quantity < quantity) {
      throw new Error('Insufficient quantity in stock');
    }

    const newQuantity = sweet.quantity - quantity;
    return localStorage.updateSweet(id, { quantity: newQuantity });
  }

  static async restockSweet(id: string, quantity: number): Promise<Sweet | null> {
    const sweet = localStorage.findSweetById(id);
    
    if (!sweet) return null;
    
    const newQuantity = sweet.quantity + quantity;
    return localStorage.updateSweet(id, { quantity: newQuantity });
  }
}