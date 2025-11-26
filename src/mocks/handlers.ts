import { http, HttpResponse } from 'msw';
import type { Product } from '@/types/product';
import products from '../../public/api/products.json';
import productsError from '../../public/api/products-error.json';
import product1 from '../../public/api/product-1.json';
import product2 from '../../public/api/product-2.json';
import product3 from '../../public/api/product-3.json';
import product4 from '../../public/api/product-4.json';
import product5 from '../../public/api/product-5.json';
import product6 from '../../public/api/product-6.json';
import checkoutResponse from '../../public/api/checkout-response.json';

const productMap: Record<string, Product> = {
  '1': product1 as Product,
  '2': product2 as Product,
  '3': product3 as Product,
  '4': product4 as Product,
  '5': product5 as Product,
  '6': product6 as Product,
};

export const handlers = [
  http.get('/api/products.json', () => {
    console.log('[MSW] GET /api/products.json handler hit');
    return HttpResponse.json(products);
  }),
  http.get('/api/products-error.json', () => {
    console.log('[MSW] GET /api/products-error.json handler hit');
    return HttpResponse.json(productsError, { status: 500 });
  }),
  http.get('/api/product-:id.json', ({ params }) => {
    const productId = params.id as string;
    const product = productMap[productId];

    if (!product) {
      return HttpResponse.json(
        { error: true, message: `Product with id ${productId} not found` },
        { status: 404 }
      );
    }

    return HttpResponse.json(product);
  }),
  http.post('/api/checkout', async ({ request }) => {
    console.log('[MSW] POST /api/checkout handler hit');
    // Read the body to mimic real endpoint behavior in tests
    try {
      await request.json();
    } catch {
      // Ignore body parsing errors to keep handler resilient
    }

    return HttpResponse.json(checkoutResponse);
  }),
];




