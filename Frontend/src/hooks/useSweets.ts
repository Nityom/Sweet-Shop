import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { sweetService } from '../services/sweetService';
import type { CreateSweetData, UpdateSweetData, SearchParams, PurchaseData, RestockData } from '../types/sweet';
import toast from 'react-hot-toast';

export const useSweets = (limit?: number, offset?: number) => {
  return useQuery({
    queryKey: ['sweets', limit, offset],
    queryFn: () => sweetService.getAllSweets(limit, offset),
  });
};

export const useSweet = (id: string) => {
  return useQuery({
    queryKey: ['sweet', id],
    queryFn: () => sweetService.getSweetById(id),
    enabled: !!id,
  });
};

export const useSearchSweets = (params: SearchParams) => {
  return useQuery({
    queryKey: ['searchSweets', params],
    queryFn: () => sweetService.searchSweets(params),
    enabled: Object.keys(params).length > 0,
  });
};

export const useCreateSweet = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateSweetData) => sweetService.createSweet(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      toast.success('Sweet created successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create sweet';
      toast.error(message);
    },
  });
};

export const useUpdateSweet = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSweetData }) => 
      sweetService.updateSweet(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      queryClient.invalidateQueries({ queryKey: ['sweet', variables.id] });
      toast.success('Sweet updated successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update sweet';
      toast.error(message);
    },
  });
};

export const useDeleteSweet = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => sweetService.deleteSweet(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      toast.success('Sweet deleted successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete sweet';
      toast.error(message);
    },
  });
};

export const usePurchaseSweet = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: PurchaseData }) => 
      sweetService.purchaseSweet(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      queryClient.invalidateQueries({ queryKey: ['sweet', variables.id] });
      toast.success('Purchase completed successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Purchase failed';
      toast.error(message);
    },
  });
};

export const useRestockSweet = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: RestockData }) => 
      sweetService.restockSweet(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      queryClient.invalidateQueries({ queryKey: ['sweet', variables.id] });
      toast.success('Sweet restocked successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Restocking failed';
      toast.error(message);
    },
  });
};