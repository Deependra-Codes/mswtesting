export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CartTotals {
  subtotal: number;
  tax: number;
  grandTotal: number;
}

/**
 * Calculates cart totals including subtotal, tax, and grand total
 * @param items - Array of cart items
 * @param taxRate - Tax rate as a decimal (e.g., 0.18 for 18%)
 * @returns Object containing subtotal, tax, and grandTotal
 */
export function calculateTotals(items: CartItem[], taxRate: number): CartTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  const grandTotal = subtotal + tax;

  return {
    subtotal,
    tax,
    grandTotal,
  };
}

/**
 * Loads cart from localStorage
 */
export function loadCartFromStorage(): CartItem[] {
  try {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

/**
 * Saves cart to localStorage
 */
export function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem('cart', JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
  }
}
