export interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  stock: number;
  sku: string;
  specifications?: Record<string, string>;
}

export interface CheckoutResponse {
  success: boolean;
  orderId: string;
  message: string;
  estimatedDelivery: string;
}

export interface ApiError {
  error: boolean;
  message: string;
  code: number;
}
