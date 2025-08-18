'use client';

import useSWR from 'swr';
import { fetchProductById } from '@/data/products';
import { notFound } from 'next/navigation';
import ProductDetailsWrapper from './ProductDetailsWrapper';
import { use } from 'react'; // Import use from React

// SWR fetcher function
const fetcher = async (id) => {
  return await fetchProductById(id);
};

export default function ProductPage({ params }) {
  // Unwrap params using React.use()
  const { id } = use(params);

  // Use SWR for client-side caching
  const { data: product, error } = useSWR(id, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 5 * 60 * 1000, // 5 minutes
  });

  if (error) return <div>Failed to load product.</div>;
  if (!product) return <div>Loading...</div>;
  if (!product) notFound();

  return (
    <div className="p-8 bg-white rounded-lg shadow-xl">
      <ProductDetailsWrapper product={product} />
    </div>
  );
}
