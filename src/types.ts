export interface Product {
  id: number | string;
  title: string;
  price: number;
  category: string;
  image: string;
  description?: string;
  gender?: 'Women' | 'Men' | 'Unisex';
  stock?: number;
  rating?: number;
  reviewsCount?: number;
  details?: string[];
  colors?: string[]; // hex codes or names
  sizes?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  content: string;
  date: string;
  verified: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: 'In Transit' | 'Delivered' | 'Cancelled' | 'Processing' | 'Shipped';
  items: {
    product: Product;
    quantity: number;
    color?: string;
    size?: string;
  }[];
  total: number;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

export type Screen = 
  | 'home'
  | 'shop'
  | 'product-details'
  | 'cart'
  | 'wishlist'
  | 'profile'
  | 'orders'
  | 'admin'
  | 'checkout'
  | 'signin';
