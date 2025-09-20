import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../models/User';
import { Sweet } from '../models/Sweet';

const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const SWEETS_FILE = path.join(DATA_DIR, 'sweets.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

class LocalStorage {
  private loadData<T>(filePath: string, defaultData: T[] = []): T[] {
    try {
      if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
      }
      return defaultData;
    } catch (error) {
      console.error(`Error loading data from ${filePath}:`, error);
      return defaultData;
    }
  }

  private saveData<T>(filePath: string, data: T[]): void {
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(`Error saving data to ${filePath}:`, error);
      throw error;
    }
  }

  // User operations
  getUsers(): User[] {
    return this.loadData<User>(USERS_FILE);
  }

  saveUsers(users: User[]): void {
    this.saveData(USERS_FILE, users);
  }

  addUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User {
    const users = this.getUsers();
    const newUser: User = {
      ...user,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    users.push(newUser);
    this.saveUsers(users);
    return newUser;
  }

  findUserByEmail(email: string): User | null {
    const users = this.getUsers();
    return users.find(user => user.email === email) || null;
  }

  findUserById(id: string): User | null {
    const users = this.getUsers();
    return users.find(user => user.id === id) || null;
  }

  // Sweet operations
  getSweets(): Sweet[] {
    return this.loadData<Sweet>(SWEETS_FILE);
  }

  saveSweets(sweets: Sweet[]): void {
    this.saveData(SWEETS_FILE, sweets);
  }

  addSweet(sweet: Omit<Sweet, 'id' | 'createdAt' | 'updatedAt'>): Sweet {
    const sweets = this.getSweets();
    const newSweet: Sweet = {
      ...sweet,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    sweets.push(newSweet);
    this.saveSweets(sweets);
    return newSweet;
  }

  findSweetById(id: string): Sweet | null {
    const sweets = this.getSweets();
    return sweets.find(sweet => sweet.id === id) || null;
  }

  updateSweet(id: string, updates: Partial<Sweet>): Sweet | null {
    const sweets = this.getSweets();
    const index = sweets.findIndex(sweet => sweet.id === id);
    
    if (index === -1) return null;
    
    const existingSweet = sweets[index];
    if (!existingSweet) return null;
    
    const updatedSweet: Sweet = {
      id: existingSweet.id,
      name: updates.name ?? existingSweet.name,
      category: updates.category ?? existingSweet.category,
      price: updates.price ?? existingSweet.price,
      quantity: updates.quantity ?? existingSweet.quantity,
      description: updates.description ?? existingSweet.description,
      imageUrl: updates.imageUrl ?? existingSweet.imageUrl,
      createdAt: existingSweet.createdAt,
      updatedAt: new Date(),
    };
    
    sweets[index] = updatedSweet;
    this.saveSweets(sweets);
    return updatedSweet;
  }

  deleteSweet(id: string): boolean {
    const sweets = this.getSweets();
    const index = sweets.findIndex(sweet => sweet.id === id);
    
    if (index === -1) return false;
    
    sweets.splice(index, 1);
    this.saveSweets(sweets);
    return true;
  }

  // Initialize with sample data
  initializeData(): void {
    // Check if we already have data
    if (this.getUsers().length === 0) {
      // Add default admin user
      this.addUser({
        email: 'admin@sweetshop.com',
        password: '$2a$12$Ke02R7.cG8wP/9EK5k8YbeGWL1qKJXGKY8mVB4qVXmqG8A.8p.zN6', // hashed 'admin123'
        firstName: 'Admin',
        lastName: 'User',
        isAdmin: true,
      });
    }

    if (this.getSweets().length === 0) {
      // Add sample sweets
      const sampleSweets = [
        {
          name: 'Chocolate Fudge',
          category: 'Chocolate',
          price: 5.99,
          quantity: 50,
          description: 'Rich and creamy chocolate fudge made with premium cocoa',
          imageUrl: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=300&h=200&fit=crop',
        },
        {
          name: 'Strawberry Gummies',
          category: 'Gummy',
          price: 3.49,
          quantity: 100,
          description: 'Delicious strawberry-flavored gummy bears',
          imageUrl: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=300&h=200&fit=crop',
        },
        {
          name: 'Vanilla Toffee',
          category: 'Toffee',
          price: 4.29,
          quantity: 75,
          description: 'Smooth vanilla toffee with a buttery finish',
          imageUrl: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=300&h=200&fit=crop',
        },
        {
          name: 'Mint Chocolate Chip',
          category: 'Chocolate',
          price: 6.79,
          quantity: 30,
          description: 'Refreshing mint chocolate with dark chocolate chips',
          imageUrl: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=300&h=200&fit=crop',
        },
        {
          name: 'Sour Worms',
          category: 'Sour',
          price: 2.99,
          quantity: 200,
          description: 'Tangy sour worms in assorted fruit flavors',
          imageUrl: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=200&fit=crop',
        },
        {
          name: 'Caramel Delight',
          category: 'Caramel',
          price: 5.49,
          quantity: 40,
          description: 'Premium caramel candy with sea salt finish',
          imageUrl: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=300&h=200&fit=crop',
        },
      ];

      sampleSweets.forEach(sweet => this.addSweet(sweet));
    }
  }
}

export const localStorage = new LocalStorage();