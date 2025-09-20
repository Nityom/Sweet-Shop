import api from './api';
import type { 
  Sweet, 
  CreateSweetData, 
  UpdateSweetData, 
  SearchParams, 
  PurchaseData, 
  RestockData,
  ApiResponse,
  SweetsResponse 
} from '../types/sweet';

export const sweetService = {
  async getAllSweets(limit = 50, offset = 0): Promise<ApiResponse<SweetsResponse>> {
    const response = await api.get(`/sweets?limit=${limit}&offset=${offset}`);
    return response.data;
  },

  async getSweetById(id: string): Promise<ApiResponse<{ sweet: Sweet }>> {
    const response = await api.get(`/sweets/${id}`);
    return response.data;
  },

  async createSweet(data: CreateSweetData): Promise<ApiResponse<{ sweet: Sweet }>> {
    const response = await api.post('/sweets', data);
    return response.data;
  },

  async updateSweet(id: string, data: UpdateSweetData): Promise<ApiResponse<{ sweet: Sweet }>> {
    const response = await api.put(`/sweets/${id}`, data);
    return response.data;
  },

  async deleteSweet(id: string): Promise<ApiResponse<{}>> {
    const response = await api.delete(`/sweets/${id}`);
    return response.data;
  },

  async searchSweets(params: SearchParams): Promise<ApiResponse<SweetsResponse>> {
    const queryParams = new URLSearchParams();
    
    if (params.name) queryParams.append('name', params.name);
    if (params.category) queryParams.append('category', params.category);
    if (params.minPrice !== undefined) queryParams.append('minPrice', params.minPrice.toString());
    if (params.maxPrice !== undefined) queryParams.append('maxPrice', params.maxPrice.toString());
    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.offset) queryParams.append('offset', params.offset.toString());

    const response = await api.get(`/sweets/search?${queryParams.toString()}`);
    return response.data;
  },

  async purchaseSweet(id: string, data: PurchaseData): Promise<ApiResponse<{ sweet: Sweet }>> {
    const response = await api.post(`/sweets/${id}/purchase`, data);
    return response.data;
  },

  async restockSweet(id: string, data: RestockData): Promise<ApiResponse<{ sweet: Sweet }>> {
    const response = await api.post(`/sweets/${id}/restock`, data);
    return response.data;
  },
};