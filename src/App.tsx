/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

// Screen Imports
import { HomeScreen } from './screens/HomeScreen';
import { ShopScreen } from './screens/ShopScreen';
import { ProductDetailsScreen } from './screens/ProductDetailsScreen';
import { CartScreen } from './screens/CartScreen';
import { WishlistScreen } from './screens/WishlistScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { OrdersScreen } from './screens/OrdersScreen';
import { AdminScreen } from './screens/AdminScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';

// Core Switch View component
const MainContent: React.FC = () => {
  const { currentScreen } = useApp();

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen />;
      case 'shop':
        return <ShopScreen />;
      case 'product-details':
        return <ProductDetailsScreen />;
      case 'cart':
        return <CartScreen />;
      case 'wishlist':
        return <WishlistScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'orders':
        return <OrdersScreen />;
      case 'admin':
        return <AdminScreen />;
      case 'checkout':
        return <CheckoutScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fafafc] text-gray-900 overflow-x-hidden selection:bg-neutral-900 selection:text-white">
      {/* Sticky Header Nav Bar */}
      <Header />

      {/* Main Screen Content with responsive sizing limits */}
      <main className="flex-grow w-full py-2">
        {renderActiveScreen()}
      </main>

      {/* Corporate Footers */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
