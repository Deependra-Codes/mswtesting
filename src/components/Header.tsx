import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';

export function Header() {
  const { getItemCount } = useCart();

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent hover:from-primary-700 hover:to-primary-600 transition-all"
          >
            🛍️ TDD Store
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-primary-50"
              aria-label="Home"
            >
              Home
            </Link>
            <Link
              to="/cart"
              className="relative text-gray-700 hover:text-primary-600 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-primary-50 flex items-center gap-2"
              aria-label="Shopping cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              Cart
              {getItemCount() > 0 && (
                <span
                  className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-pulse"
                  data-testid="cart-count"
                  aria-label={`${getItemCount()} items in cart`}
                >
                  {getItemCount()}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
