/**
 * Formats a price value in Indian Rupees (INR)
 * @param price - The price value in paise (smallest currency unit)
 * @returns Formatted price string with ₹ symbol and proper comma separation
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}
