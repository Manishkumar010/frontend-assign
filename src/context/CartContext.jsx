'use client';

import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // i am take a itme from a local storage and store in state
  useEffect(() => {
    try {
      const stored = localStorage.getItem('cart');
      if (stored) {
        setCartItems(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Invalid JSON in localStorage, resetting cart:", error);
      localStorage.removeItem('cart');
      setCartItems([]);
    }
  }, []);


  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

 const addToCart = (product, selectedColor = "Default", selectedSize = "Default") => {
  setCartItems((prev) => {
    const existing = prev.find(
      (item) =>
        item.id === product.id &&
        item.color === selectedColor &&
        item.size === selectedSize
    );

    if (existing) {
      return prev.map((item) =>
        item.id === product.id &&
        item.color === selectedColor &&
        item.size === selectedSize
          ? { ...item, quantity: (item.quantity || 0) + 1 }
          : item
      );
    } else {
      return [
        ...prev,
        {
          ...product,
          color: selectedColor,
          size: selectedSize,
          quantity: 1,
        },
      ];
    }
  });
};


  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  console.log("cart count",cartCount)

  return (
    <CartContext.Provider
      value={{ cartItems, cartCount, addToCart}}
    >
      {children}
    </CartContext.Provider>
  );
};
