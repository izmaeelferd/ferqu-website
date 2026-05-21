import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App.jsx';
import '@/index.css';
import { CartProvider } from '@/hooks/useCart.jsx';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import { WishlistProvider } from '@/contexts/WishlistContext.jsx';
import { LoyaltyProvider } from '@/contexts/LoyaltyContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <CartProvider>
      <WishlistProvider>
        <LoyaltyProvider>
          <App />
        </LoyaltyProvider>
      </WishlistProvider>
    </CartProvider>
  </AuthProvider>
);