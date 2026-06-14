import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, Screen } from '../types';
import { products as initialProducts, initialOrders } from '../data';

interface AppContextType {
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  selectedProductId: string;
  setSelectedProductId: (id: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, size?: string, color?: string, qty?: number) => void;
  removeFromCart: (productId: string | number, size?: string, color?: string) => void;
  updateCartQuantity: (productId: string | number, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string | number) => boolean;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  addOrder: (order: Order) => void;
  currentUser: { name: string; email: string; avatar: string; rating: string } | null;
  setCurrentUser: (user: any) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  promoDiscount: number;
  applyPromo: (code: string) => boolean;
  currency: 'USD' | 'INR';
  setCurrency: (curr: 'USD' | 'INR') => void;
  formatPrice: (usdPrice: number) => string;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedProductId, setSelectedProductId] = useState<string>('sculpted-wool-blazer');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const initialItem = initialProducts.find(p => p.id === 'sculptural-wool-overcoat');
    if (initialItem) {
      return [{ product: initialItem, quantity: 1, selectedColor: '#0D0D0D', selectedSize: 'M' }];
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const wanted = ['sculpted-wool-blazer', 'traverse-tote', 'elara-pump', 'oracle-knit'];
    return initialProducts.filter(p => wanted.includes(String(p.id)));
  });

  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [currentUser, setCurrentUser] = useState<any>({
    name: 'Julian Vance',
    email: 'j.vance@lumiere.com',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgWmKkVDhyisIMqlQX--DI6t-S_ScxuI3qkvl3q6jozs3E5QnCZxZA871iqtfCufYp157muXYSFOQTA0ML822AC2VgBVpj4k69n-l_pZlUoYfZJFYSxWwZRIySI9u137P0BDpZQ94P7vvz9MjTX2F_atAEQ6nN6O9y2baoKiI7nQWtkIXvTHjDFv4I2srDgUIFblafPks-IHQjoNEpZvK_bNcXd5_uJ6JAEii67evtB_1UomSykoH3ZRuj3Ycyxzjms2Av-eifljo',
    rating: 'Gold Member'
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [promoDiscount, setPromoDiscount] = useState<number>(0);
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');

  // ✅ darkMode state — INSIDE AppProvider
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  // Sync scroll on screen change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScreen]);

  const addToCart = (product: Product, size?: string, color?: string, qty: number = 1) => {
    const s = size || (product.sizes && product.sizes[0]) || 'One Size';
    const c = color || (product.colors && product.colors[0]) || 'Default';

    setCart(prev => {
      const existing = prev.find(item =>
        item.product.id === product.id &&
        item.selectedSize === s &&
        item.selectedColor === c
      );
      if (existing) {
        return prev.map(item =>
          (item.product.id === product.id && item.selectedSize === s && item.selectedColor === c)
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty, selectedSize: s, selectedColor: c }];
    });
  };

  const removeFromCart = (productId: string | number, size?: string, color?: string) => {
    setCart(prev => prev.filter(item => {
      const matchId = item.product.id === productId;
      const matchSize = size ? item.selectedSize === size : true;
      const matchColor = color ? item.selectedColor === color : true;
      return !(matchId && matchSize && matchColor);
    }));
  };

  const updateCartQuantity = (productId: string | number, quantity: number, size?: string, color?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart(prev => prev.map(item => {
      const matchId = item.product.id === productId;
      const matchSize = size ? item.selectedSize === size : true;
      const matchColor = color ? item.selectedColor === color : true;
      if (matchId && matchSize && matchColor) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: string | number) => {
    return wishlist.some(p => p.id === productId);
  };

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  const applyPromo = (code: string): boolean => {
    const formatted = code.toUpperCase().trim();
    if (formatted === 'LUMIERE20' || formatted === 'LUMIÈRE20') {
      setPromoCode(formatted);
      setPromoDiscount(20);
      return true;
    }
    return false;
  };

  const formatPrice = (usdPrice: number): string => {
    if (currency === 'INR') {
      const inrValue = Math.round(usdPrice * 82.5);
      return `₹${inrValue.toLocaleString('en-IN')}`;
    }
    return `$${usdPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        products,
        setProducts,
        selectedProductId,
        setSelectedProductId,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        setOrders,
        addOrder,
        currentUser,
        setCurrentUser,
        promoCode,
        setPromoCode,
        promoDiscount,
        applyPromo,
        currency,
        setCurrency,
        formatPrice,
        darkMode,
        toggleDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};