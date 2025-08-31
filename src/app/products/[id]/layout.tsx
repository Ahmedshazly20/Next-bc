import { Metadata } from 'next';
import React from 'react';

export async function generateMetadata({ params }) {
  const response = await fetch(`https://dummyjson.com/products/${params.id}`);
  const product = await response.json();

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      images: [product.thumbnail],
    },
  };
}

export default function ProductLayout({ children }) {
  return (
    <div>
      {children}
    </div>
  );
}