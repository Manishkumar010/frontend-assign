'use client';

import React, { useContext } from 'react'
import Header from "../../components/Header"
import { CartContext } from '@/context/CartContext';

const Cart = () => {
  const { cartCount} = useContext(CartContext);
  return (
    <>
      <Header />
      <>
        <h1 className='text-6xl  text-center m-5'>Total Cart Box</h1>
        <h2 className='text-6xl  text-center m-5'>{cartCount}</h2>
      
      </>
    </>
  )
}

export default Cart