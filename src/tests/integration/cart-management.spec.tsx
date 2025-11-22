import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { CartPage } from '@/pages/CartPage';
import { CartProvider } from '@/context/CartContext';

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <CartProvider>{ui}</CartProvider>
    </BrowserRouter>
  );
};

describe('Cart Management Integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('displays empty cart message when cart is empty', () => {
    renderWithProviders(<CartPage />);

    expect(screen.getByTestId('empty-cart')).toBeInTheDocument();
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('displays cart items and calculates totals correctly', async () => {
    const cartItems = [
      {
        id: '1',
        name: 'Product 1',
        price: 1000,
        quantity: 2,
        image: '/images/test.jpg',
      },
      {
        id: '2',
        name: 'Product 2',
        price: 500,
        quantity: 1,
        image: '/images/test2.jpg',
      },
    ];
    localStorage.setItem('cart', JSON.stringify(cartItems));

    renderWithProviders(<CartPage />);

    await waitFor(() => {
      expect(screen.getByText('Product 1')).toBeInTheDocument();
      expect(screen.getByText('Product 2')).toBeInTheDocument();
    });

    // Check subtotal: (1000 * 2) + (500 * 1) = 2500
    expect(screen.getByText(/₹2,500.00/)).toBeInTheDocument();
  });

  it('updates quantity when user changes input', async () => {
    const user = userEvent.setup();
    const cartItems = [
      {
        id: '1',
        name: 'Product 1',
        price: 1000,
        quantity: 1,
        image: '/images/test.jpg',
      },
    ];
    localStorage.setItem('cart', JSON.stringify(cartItems));

    renderWithProviders(<CartPage />);

    await waitFor(() => {
      expect(screen.getByText('Product 1')).toBeInTheDocument();
    });

    const quantityInput = screen.getByLabelText(/quantity/i) as HTMLInputElement | null;
    expect(quantityInput.value).toBe('1');

    await user.clear(quantityInput);
    await user.type(quantityInput, '3');

    // Wait for cart to update
    await waitFor(() => {
      const stored = localStorage.getItem('cart');
      const cart = JSON.parse(stored!);
      expect(cart[0].quantity).toBe(3);
    });
  });

  it('removes item when remove button is clicked', async () => {
    const user = userEvent.setup();
    const cartItems = [
      {
        id: '1',
        name: 'Product 1',
        price: 1000,
        quantity: 1,
        image: '/images/test.jpg',
      },
      {
        id: '2',
        name: 'Product 2',
        price: 500,
        quantity: 1,
        image: '/images/test2.jpg',
      },
    ];
    localStorage.setItem('cart', JSON.stringify(cartItems));

    renderWithProviders(<CartPage />);

    await waitFor(() => {
      expect(screen.getByText('Product 1')).toBeInTheDocument();
      expect(screen.getByText('Product 2')).toBeInTheDocument();
    });

    const removeButtons = screen.getAllByRole('button', { name: /remove/i });
    await user.click(removeButtons[0]);

    await waitFor(() => {
      expect(screen.queryByText('Product 1')).not.toBeInTheDocument();
      expect(screen.getByText('Product 2')).toBeInTheDocument();
    });
  });
});
