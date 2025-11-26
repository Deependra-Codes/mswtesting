import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/currency';
import { calculateTotals } from '@/lib/cart';
import { useEffect, useState } from 'react';

const TAX_RATE = 0.18; // 18% GST

export function CartPage() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, getItemCount } = useCart();
  const totals = calculateTotals(items, TAX_RATE);

  // Local state to make quantity input editing smoother (supports clear + type flows)
  const [quantityInputs, setQuantityInputs] = useState<Record<string, string>>({});

  // Keep local input values in sync when cart items change
  useEffect(() => {
    setQuantityInputs(prev => {
      const next: Record<string, string> = {};
      for (const item of items) {
        const existing = prev[item.id];
        next[item.id] = existing ?? String(item.quantity);
      }
      return next;
    });
  }, [items]);

  const handleQuantityChange = (id: string, value: string) => {
    setQuantityInputs(prev => ({ ...prev, [id]: value }));

    const parsed = parseInt(value, 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      updateQuantity(id, parsed);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
            Shopping Cart
          </h1>
          <p className="text-gray-600">Review your items before checkout</p>
        </div>
        <div className="text-center py-16" data-testid="empty-cart">
          <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
            <svg
              className="w-16 h-16 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <p className="text-gray-500 text-xl font-medium mb-2">Your cart is empty.</p>
          <p className="text-gray-400 text-sm mb-6">Add some products to get started!</p>
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-lg hover:from-primary-700 hover:to-primary-600 font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
          Shopping Cart
        </h1>
        <p className="text-gray-600">Review your items before checkout</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg divide-y overflow-hidden">
            {items.map(item => (
              <div key={item.id} className="p-4 flex gap-4" data-testid={`cart-item-${item.id}`}>
                <img
                  src={item.image || '/placeholder.jpg'}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-md"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-primary-600 font-semibold mb-4">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-4">
                    <label htmlFor={`quantity-${item.id}`} className="text-sm text-gray-600">
                      Quantity:
                    </label>
                    <input
                      id={`quantity-${item.id}`}
                      type="number"
                      min="1"
                      value={quantityInputs[item.id] ?? String(item.quantity)}
                      onChange={e => handleQuantityChange(item.id, e.target.value)}
                      className="w-20 px-2 py-1 border border-gray-300 rounded-md text-center"
                      aria-label={`Quantity for ${item.name}`}
                    />
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-700 text-sm font-semibold"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({getItemCount()} items)</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (GST 18%)</span>
                <span>{formatPrice(totals.tax)}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>{formatPrice(totals.grandTotal)}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full px-6 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-lg hover:from-primary-700 hover:to-primary-600 font-bold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
