import { describe, it, expect } from 'vitest';
import { formatPrice } from '@/lib/currency';

describe('formatPrice', () => {
  it('formats price in INR with currency symbol', () => {
    expect(formatPrice(10100)).toBe('₹10,100.00');
  });

  it('formats small prices correctly', () => {
    expect(formatPrice(100)).toBe('₹100.00');
  });

  it('formats zero correctly', () => {
    expect(formatPrice(0)).toBe('₹0.00');
  });

  it('formats large prices with proper comma separation', () => {
    expect(formatPrice(1234567)).toBe('₹12,34,567.00');
  });

  it('formats decimal prices correctly', () => {
    expect(formatPrice(1299.99)).toBe('₹1,299.99');
  });
});
