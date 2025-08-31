// src/app/products/[id]/page.tsx
import React, { Suspense } from 'react';
import ProductDetails from './ProductDetails'; // المكون العميل

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  tags?: string[];
  reviews?: any[];
  availabilityStatus?: string;
}

const getProduct = async (id: string): Promise<Product | null> => {
  try {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    if (!response.ok) {
      return null;
    }
    return response.json();
  } catch (error) {
    console.error('Failed to fetch product:', error);
    return null;
  }
};

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">Product not found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">The product you are looking for does not exist.</p>
          <Link
            href="/products"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<div>Loading product details...</div>}>
      <ProductDetails product={product} />
    </Suspense>
  );
}