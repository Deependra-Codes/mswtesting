import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProductPage } from '@/pages/ProductPage';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/Header';

const renderWithProviders = (
  ui: React.ReactElement,
  options: { initialEntries?: string[]; routePath?: string } = {}
) => {
  const { initialEntries = ['/product/1'], routePath = '/product/:id' } = options;

  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <CartProvider>
        <Routes>
          <Route path={routePath} element={ui} />
        </Routes>
      </CartProvider>
    </MemoryRouter>
  );
};

describe('Add to Cart Integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('adds product to cart from product page', async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <Header />
        <ProductPage />
      </>
    );

    // Wait for product to load
    await waitFor(() => {
      expect(screen.getByText('Handmade Leather Wallet')).toBeInTheDocument();
    });

    // Find and click Add to Cart button
    const addButton = screen.getByRole('button', { name: /add to cart/i });
    await user.click(addButton);

    // Check that cart count updates
    await waitFor(() => {
      const cartCount = screen.getByTestId('cart-count');
      expect(cartCount).toHaveTextContent('1');
    });
  });

  it('increments quantity when adding same product twice', async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <Header />
        <ProductPage />
      </>
    );

    await waitFor(() => {
      expect(screen.getByText('Handmade Leather Wallet')).toBeInTheDocument();
    });

    const addButton = screen.getByRole('button', { name: /add to cart/i });

    // Add first time
    await user.click(addButton);
    await waitFor(() => {
      expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
    });

    // Add second time
    await user.click(addButton);
    await waitFor(() => {
      expect(screen.getByTestId('cart-count')).toHaveTextContent('2');
    });
  });

  it('persists cart to localStorage', async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <Header />
        <ProductPage />
      </>
    );

    await waitFor(() => {
      expect(screen.getByText('Handmade Leather Wallet')).toBeInTheDocument();
    });

    const addButton = screen.getByRole('button', { name: /add to cart/i });
    await user.click(addButton);

    await waitFor(() => {
      const stored = localStorage.getItem('cart');
      expect(stored).toBeTruthy();
      const cart = JSON.parse(stored!);
      expect(cart).toHaveLength(1);
      expect(cart[0].id).toBe('1');
      expect(cart[0].quantity).toBe(1);
    });
  });

  it('loads cart from localStorage on mount', async () => {
    const existingCart = [
      {
        id: '1',
        name: 'Handmade Leather Wallet',
        price: 1299,
        quantity: 2,
        image: '/images/wallet-1.jpg',
      },
    ];
    localStorage.setItem('cart', JSON.stringify(existingCart));

    renderWithProviders(<Header />, { initialEntries: ['/'], routePath: '/' });

    await waitFor(() => {
      const cartCount = screen.getByTestId('cart-count');
      expect(cartCount).toHaveTextContent('2');
    });
  });
});
