import { describe, it, expect } from 'vitest';
import { calculateTotals, CartItem } from '@/lib/cart';

describe('calculateTotals', () => {
  const taxRate = 0.18; // 18% GST

  it('calculates subtotal, tax, and grand total for empty cart', () => {
    const items: CartItem[] = [];
    const result = calculateTotals(items, taxRate);

    expect(result.subtotal).toBe(0);
    expect(result.tax).toBe(0);
    expect(result.grandTotal).toBe(0);
  });

  it('calculates totals for single item', () => {
    const items: CartItem[] = [{ id: '1', name: 'Product 1', price: 1000, quantity: 1, image: '' }];
    const result = calculateTotals(items, taxRate);

    expect(result.subtotal).toBe(1000);
    expect(result.tax).toBe(180);
    expect(result.grandTotal).toBe(1180);
  });

  it('calculates totals for multiple items with different quantities', () => {
    const items: CartItem[] = [
      { id: '1', name: 'Product 1', price: 1000, quantity: 2, image: '' },
      { id: '2', name: 'Product 2', price: 500, quantity: 3, image: '' },
    ];
    const result = calculateTotals(items, taxRate);

    expect(result.subtotal).toBe(3500); // (1000 * 2) + (500 * 3)
    expect(result.tax).toBe(630); // 3500 * 0.18
    expect(result.grandTotal).toBe(4130);
  });

  it('handles zero quantity items', () => {
    const items: CartItem[] = [{ id: '1', name: 'Product 1', price: 1000, quantity: 0, image: '' }];
    const result = calculateTotals(items, taxRate);

    expect(result.subtotal).toBe(0);
    expect(result.tax).toBe(0);
    expect(result.grandTotal).toBe(0);
  });

  it('rounds tax to 2 decimal places', () => {
    const items: CartItem[] = [{ id: '1', name: 'Product 1', price: 333, quantity: 1, image: '' }];
    const result = calculateTotals(items, taxRate);

    expect(result.subtotal).toBe(333);
    expect(result.tax).toBeCloseTo(59.94, 2);
    expect(result.grandTotal).toBeCloseTo(392.94, 2);
  });
});
