'use client';

import { useState, useContext, useEffect } from 'react';
import ProductDetails from '@/components/ProductDetails';
import RecentlyViewed from '@/components/RecentlyViewed';
import { CartContext } from '@/context/CartContext';

/**
 * ProductDetailsWrapper
 * - Handles color/size selection and synchronization
 * - Adds product to cart using context
 * - Persists recently viewed products in localStorage
 */
export default function ProductDetailsWrapper({ product }) {
  const { addToCart } = useContext(CartContext);

  // State for selected color and size
  const [selectedColor, setSelectedColor] = useState(product.variants[0].color);
  const [availableSizes, setAvailableSizes] = useState(
    product.variants.find(v => v.color === selectedColor)?.sizes || []
  );
  const [selectedSize, setSelectedSize] = useState(availableSizes[0] || '');

  useEffect(() => {
    const variant = product.variants.find(v => v.color === selectedColor);
    setAvailableSizes(variant ? variant.sizes : []);
    setSelectedSize(variant?.sizes[0] || '');
  }, [selectedColor, product.variants]);

  // Save current product to recently viewed in localStorage
  useEffect(() => {
    const RECENTLY_VIEWED_KEY = 'recently_viewed_products';
    if (!product?.id) return;
    const stored = JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY) || '[]');
    const filtered = stored.filter(p => p.id !== product.id);
    const updated = [
      { id: product.id, name: product.name, image: product.image },
      ...filtered,
    ];
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(updated.slice(0, 3)));
  }, [product.id, product.name, product.image]);

  // Add to cart handler
  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size.');
      return;
    }
    addToCart(product, selectedColor, selectedSize);
  };

  return (
    <>
      <ProductDetails
        product={product}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onColorSelect={setSelectedColor}
        onSizeSelect={setSelectedSize}
        onAddToCart={handleAddToCart}
        availableSizesForColor={availableSizes}
      />
      <RecentlyViewed />
    </>
  );
}
