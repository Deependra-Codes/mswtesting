import { useEffect, useState } from 'react';
import { Product } from '@/types/product';
import { ProductGrid } from '@/components/ProductGrid';

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // Check for error fixture
        const urlParams = new URLSearchParams(window.location.search);
        const fixture = urlParams.get('fixture');
        const apiUrl = fixture === 'error' ? '/api/products-error.json' : '/api/products.json';

        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.error) {
          setError(data.message || 'Failed to load products');
          setProducts([]);
        } else {
          setProducts(data);
        }
      } catch {
        setError('Failed to load products. Please try again later.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600"></div>
          <p className="mt-6 text-gray-600 text-lg font-medium">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="bg-red-50 border border-red-200 rounded-lg p-4 mx-4 my-8"
        data-testid="error-banner"
      >
        <p className="text-red-800">{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
          Our Products
        </h1>
        <p className="text-gray-600 text-lg">Discover our curated collection of premium products</p>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
