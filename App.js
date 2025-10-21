import React from 'react';
import { CartProvider } from './src/context/CartContext';
import Navigation from './src/config/navigation';

export default function App() {
  return (
    <CartProvider>
      <Navigation />
    </CartProvider>
  );
}
