import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import SweetCard from '../components/SweetCard';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { Sweet } from '../types/sweet';

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

// Mock hooks
vi.mock('../hooks/useSweets', () => ({
  usePurchaseSweet: () => ({ mutate: vi.fn(), isPending: false }),
  useDeleteSweet: () => ({ mutate: vi.fn(), isPending: false }),
  useRestockSweet: () => ({ mutate: vi.fn(), isPending: false }),
}));

const mockSweet: Sweet = {
  id: '1',
  name: 'Chocolate Fudge',
  category: 'Chocolate',
  price: 5.99,
  quantity: 50,
  description: 'Delicious chocolate fudge',
  imageUrl: 'https://example.com/chocolate.jpg',
  createdAt: '2023-01-01T00:00:00Z',
  updatedAt: '2023-01-01T00:00:00Z',
};

const mockUser = {
  id: '1',
  email: 'user@example.com',
  firstName: 'John',
  lastName: 'Doe',
  isAdmin: false,
  createdAt: '2023-01-01T00:00:00Z',
  updatedAt: '2023-01-01T00:00:00Z',
};

const mockAdminUser = { ...mockUser, isAdmin: true };

const renderWithProviders = (component: React.ReactElement, user = mockUser) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  // Mock the useAuth hook
  vi.doMock('../context/AuthContext', () => ({
    useAuth: () => ({
      user,
      token: 'fake-token',
      login: vi.fn(),
      register: vi.fn(),
      logout: vi.fn(),
      loading: false,
    }),
    AuthProvider: ({ children }: { children: React.ReactNode }) => children,
  }));

  return render(
    <QueryClientProvider client={queryClient}>
      {component}
    </QueryClientProvider>
  );
};

describe('SweetCard', () => {
  it('renders sweet information correctly', () => {
    renderWithProviders(<SweetCard sweet={mockSweet} />);
    
    expect(screen.getByText('Chocolate Fudge')).toBeInTheDocument();
    expect(screen.getByText('$5.99')).toBeInTheDocument();
    expect(screen.getByText('Chocolate')).toBeInTheDocument();
    expect(screen.getByText('Delicious chocolate fudge')).toBeInTheDocument();
    expect(screen.getByText('50')).toBeInTheDocument();
  });

  it('shows purchase controls for regular users', () => {
    renderWithProviders(<SweetCard sweet={mockSweet} />);
    
    expect(screen.getByRole('button', { name: /purchase/i })).toBeInTheDocument();
    expect(screen.getByDisplayValue('1')).toBeInTheDocument(); // quantity input
  });

  it('shows admin controls for admin users', () => {
    renderWithProviders(<SweetCard sweet={mockSweet} />, mockAdminUser);
    
    expect(screen.getByRole('button', { name: /purchase/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /restock/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('shows out of stock message when quantity is 0', () => {
    const outOfStockSweet = { ...mockSweet, quantity: 0 };
    renderWithProviders(<SweetCard sweet={outOfStockSweet} />);
    
    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /purchase/i })).toBeDisabled();
  });

  it('applies correct stock color coding', () => {
    // Test low stock (yellow)
    const lowStockSweet = { ...mockSweet, quantity: 5 };
    const { rerender } = renderWithProviders(<SweetCard sweet={lowStockSweet} />);
    
    let stockElement = screen.getByText('5');
    expect(stockElement).toHaveClass('text-yellow-600');
    
    // Test out of stock (red)
    const outOfStockSweet = { ...mockSweet, quantity: 0 };
    rerender(<SweetCard sweet={outOfStockSweet} />);
    
    stockElement = screen.getByText('0');
    expect(stockElement).toHaveClass('text-red-600');
    
    // Test good stock (green)
    const goodStockSweet = { ...mockSweet, quantity: 20 };
    rerender(<SweetCard sweet={goodStockSweet} />);
    
    stockElement = screen.getByText('20');
    expect(stockElement).toHaveClass('text-green-600');
  });
});