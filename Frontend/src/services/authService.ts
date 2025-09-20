import api from './api';
import type { AuthResponse, RegisterData, User } from '../types/auth';

export const authService = {
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  async getProfile(): Promise<{ status: string; data: { user: User } }> {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  async logout(): Promise<void> {
    // For now, just clear local storage
    // In a real app, you might want to call a logout endpoint
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },
};