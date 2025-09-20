import { localStorage } from '../storage/localStorage';
import { User, CreateUserInput } from '../models/User';
import bcrypt from 'bcryptjs';

export class UserService {
  static async createUser(input: CreateUserInput): Promise<Omit<User, 'password'>> {
    const hashedPassword = await bcrypt.hash(input.password, 12);
    
    const user = localStorage.addUser({
      email: input.email,
      password: hashedPassword,
      firstName: input.firstName,
      lastName: input.lastName,
      isAdmin: input.isAdmin || false,
    });

    // Remove password from response
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async findByEmail(email: string): Promise<User | null> {
    return localStorage.findUserByEmail(email);
  }

  static async findById(id: string): Promise<Omit<User, 'password'> | null> {
    const user = localStorage.findUserById(id);
    
    if (!user) return null;

    // Remove password from response
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async validatePassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }
}