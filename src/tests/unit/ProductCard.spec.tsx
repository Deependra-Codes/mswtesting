import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ProductCard } from '@/components/ProductCard';
import { Product } from '@/types/product';
import { CartProvider } from '@/context/CartContext';

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <CartProvider>{ui}</CartProvider>
    </BrowserRouter>
  );
};

describe('ProductCard', () => {
  const mockProduct: Product = {
    id: '1',
    name: 'Test Product',
    price: 1299,
    images: ['/images/test.jpg'],
    description: 'Test description',
    stock: 10,
    sku: 'TEST-001',
  };

  it('renders product name', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('renders formatted price', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/₹1,299.00/)).toBeInTheDocument();
  });

  it('renders product image with alt text', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    const image = screen.getByAltText('Test Product');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/images/test.jpg');
  });

  it('renders View button with proper aria label', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    const viewButton = screen.getByRole('button', { name: /view/i });
    expect(viewButton).toBeInTheDocument();
    expect(viewButton).toHaveAttribute('aria-label', 'View Test Product');
  });

  it('renders Add to cart button with proper aria label', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    const addButton = screen.getByRole('button', { name: /add test product to cart/i });
    expect(addButton).toBeInTheDocument();
    expect(addButton).toHaveAttribute('aria-label', 'Add Test Product to cart');
  });

  it('shows out of stock message when stock is 0', () => {
    const outOfStockProduct = { ...mockProduct, stock: 0 };
    renderWithProviders(<ProductCard product={outOfStockProduct} />);
    expect(screen.getByText(/out of stock/i)).toBeInTheDocument();
  });

  it('disables buttons when out of stock', () => {
    const outOfStockProduct = { ...mockProduct, stock: 0 };
    renderWithProviders(<ProductCard product={outOfStockProduct} />);
    const buttons = screen.getAllByRole('button');
    buttons.forEach(button => {
      expect(button).toBeDisabled();
    });
  });
});
