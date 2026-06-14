import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ShoppingBag, Heart, User, Menu, X, Sun, Moon } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    cart,
    wishlist,
    setCurrentScreen,
    currentScreen,
    darkMode,
    toggleDarkMode,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinks = [
    { label: 'COLLECTION', screen: 'home' as const },
    { label: 'SHOP ALL', screen: 'shop' as const },
  ];

  const handleNavClick = (screen: any) => {
    setCurrentScreen(screen);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b transition-colors duration-300"
      style={{
        backgroundColor: darkMode ? '#111111' : '#ffffff',
        borderColor: darkMode ? '#2a2a2a' : '#e5e7eb',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Left Nav — Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.screen}
                onClick={() => handleNavClick(link.screen)}
                className="text-[11px] font-bold tracking-[0.25em] uppercase transition-colors cursor-pointer"
                style={{ color: currentScreen === link.screen ? (darkMode ? '#ffffff' : '#000000') : (darkMode ? '#9ca3af' : '#6b7280') }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('admin')}
              className="text-[11px] font-bold tracking-[0.25em] uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
              style={{ color: currentScreen === 'admin' ? (darkMode ? '#ffffff' : '#000000') : (darkMode ? '#9ca3af' : '#6b7280') }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: darkMode ? '#4ade80' : '#16a34a' }}
              />
              ATELIER ADMIN
            </button>
          </nav>

          {/* Center — Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="font-serif font-black text-xl sm:text-2xl tracking-[0.15em] uppercase cursor-pointer transition-colors"
            style={{ color: darkMode ? '#f0f0f0' : '#000000' }}
          >
            LUMIÈRE
          </button>

          {/* Right — Action icons */}
          <div className="flex items-center gap-1 sm:gap-2">

            {/* Currency toggle */}
            <button
              onClick={() => handleNavClick('shop')}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded text-[10px] font-bold tracking-widest border transition-colors cursor-pointer"
              style={{
                color: darkMode ? '#f0f0f0' : '#000000',
                borderColor: darkMode ? '#2a2a2a' : '#e5e7eb',
                backgroundColor: darkMode ? '#1a1a1a' : '#f9fafb',
              }}
            >
              <span>⟳</span> USD
            </button>

            {/* Search */}
            <button
              onClick={() => setSearchOpen(prev => !prev)}
              className="p-2 rounded-full transition-colors cursor-pointer"
              style={{ color: darkMode ? '#f0f0f0' : '#374151' }}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Profile */}
            <button
              onClick={() => handleNavClick('profile')}
              className="p-2 rounded-full transition-colors cursor-pointer"
              style={{ color: darkMode ? '#f0f0f0' : '#374151' }}
            >
              <User className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <button
              onClick={() => handleNavClick('wishlist')}
              className="relative p-2 rounded-full transition-colors cursor-pointer"
              style={{ color: darkMode ? '#f0f0f0' : '#374151' }}
            >
              <Heart
                className="w-5 h-5"
                style={{ fill: wishlistCount > 0 ? '#ef4444' : 'none', color: wishlistCount > 0 ? '#ef4444' : undefined }}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* ✨ DARK / LIGHT MODE TOGGLE */}
            <button
              onClick={toggleDarkMode}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="relative p-2 rounded-full transition-colors cursor-pointer flex items-center justify-center"
              style={{ color: darkMode ? '#f0f0f0' : '#374151' }}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => handleNavClick('cart')}
              className="relative p-2 rounded-full transition-colors cursor-pointer"
              style={{ color: darkMode ? '#f0f0f0' : '#374151' }}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 text-white text-[9px] font-bold rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#000000' }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="md:hidden p-2 rounded-full transition-colors cursor-pointer"
              style={{ color: darkMode ? '#f0f0f0' : '#374151' }}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div
            className="pb-4 border-t pt-3 animate-fade-in"
            style={{ borderColor: darkMode ? '#2a2a2a' : '#f3f4f6' }}
          >
            <input
              type="text"
              autoFocus
              placeholder="Search collections, styles, or artisans..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  setCurrentScreen('shop');
                  setSearchOpen(false);
                }
              }}
              className="w-full text-sm font-light tracking-wider py-2 px-3 rounded-md border focus:outline-none transition-colors"
              style={{
                backgroundColor: darkMode ? '#1a1a1a' : '#f9fafb',
                color: darkMode ? '#f0f0f0' : '#111827',
                borderColor: darkMode ? '#2a2a2a' : '#e5e7eb',
              }}
            />
          </div>
        )}
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-t animate-fade-in"
          style={{
            backgroundColor: darkMode ? '#111111' : '#ffffff',
            borderColor: darkMode ? '#2a2a2a' : '#e5e7eb',
          }}
        >
          <nav className="flex flex-col py-4 px-6 gap-4">
            {navLinks.map(link => (
              <button
                key={link.screen}
                onClick={() => handleNavClick(link.screen)}
                className="text-left text-[11px] font-bold tracking-[0.25em] uppercase py-2 transition-colors cursor-pointer"
                style={{ color: darkMode ? '#f0f0f0' : '#111827' }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('admin')}
              className="text-left text-[11px] font-bold tracking-[0.25em] uppercase py-2 flex items-center gap-2 transition-colors cursor-pointer"
              style={{ color: darkMode ? '#f0f0f0' : '#111827' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
              ATELIER ADMIN
            </button>
            <button
              onClick={() => handleNavClick('orders')}
              className="text-left text-[11px] font-bold tracking-[0.25em] uppercase py-2 transition-colors cursor-pointer"
              style={{ color: darkMode ? '#f0f0f0' : '#111827' }}
            >
              MY ORDERS
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};