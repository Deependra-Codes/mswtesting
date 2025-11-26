import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { CartProvider } from '@/context/CartContext';
import { http, HttpResponse } from 'msw';
import { server } from '@/mocks/server';

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <CartProvider>{ui}</CartProvider>
    </BrowserRouter>
  );
};

describe('Catalog Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.pushState({}, 'Catalog Test', '/');
  });

  it('loads and displays products from API', async () => {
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
    server.use(
      http.get('/api/products.json', () => {
        return HttpResponse.json([]);
      })
    );

    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(screen.getByTestId('empty-state')).toBeInTheDocument();
      expect(screen.getByText(/no products available/i)).toBeInTheDocument();
    });
  });

  it('displays error banner when API fails', async () => {
    window.history.pushState({}, 'Catalog Error Test', '/?fixture=error');

    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(screen.getByTestId('error-banner')).toBeInTheDocument();
      expect(screen.getByText(/failed to load products/i)).toBeInTheDocument();
    });
  });

  it('displays error banner when fetch throws', async () => {
    server.use(
      http.get('/api/products.json', () => {
        return HttpResponse.error();
      })
    );

    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(screen.getByTestId('error-banner')).toBeInTheDocument();
    });
  });
});
