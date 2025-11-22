import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { CartProvider } from '@/context/CartContext';
import productsData from '../../../public/api/products.json';

// Mock fetch
global.fetch = vi.fn();

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <CartProvider>{ui}</CartProvider>
    </BrowserRouter>
  );
};

describe('Catalog Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('loads and displays products from API', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => productsData,
    });

    renderWithProviders(<HomePage />);

    // Should show loading state initially
    expect(screen.getByText(/loading products/i)).toBeInTheDocument();

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText('Our Products')).toBeInTheDocument();
    });

    // Check that products are rendered
    expect(screen.getByText('Handmade Leather Wallet')).toBeInTheDocument();
    expect(screen.getByText('Vintage Denim Jacket')).toBeInTheDocument();
  });

  it('displays empty state when no products are available', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(screen.getByTestId('empty-state')).toBeInTheDocument();
      expect(screen.getByText(/no products available/i)).toBeInTheDocument();
    });
  });

  it('displays error banner when API fails', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ error: true, message: 'Failed to load products' }),
    });

    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(screen.getByTestId('error-banner')).toBeInTheDocument();
      expect(screen.getByText(/failed to load products/i)).toBeInTheDocument();
    });
  });

  it('displays error banner when fetch throws', async () => {
    vi.mocked(global.fetch).mockRejectedValueOnce(new Error('Network error'));

    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(screen.getByTestId('error-banner')).toBeInTheDocument();
    });
  });
});
