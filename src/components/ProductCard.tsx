import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { toggleWishlist, isInWishlist, addToCart, formatPrice } = useApp();
  const [added, setAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const favorited = isInWishlist(product.id);
  const outOfStock = (product.stock !== undefined && product.stock <= 0);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (outOfStock) return;
    
    // Choose first size/color as default for quick addition
    const defaultSize = product.sizes ? product.sizes[0] : 'S';
    const defaultColor = product.colors ? product.colors[0] : '#000000';
    
    addToCart(product, defaultSize, defaultColor, 1);
    
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      className="group relative bg-white flex flex-col h-full border border-gray-100 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      
      {/* Product Image Stage */}
      <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden w-full select-none">
        
        {/* Out of Stock Ribbon */}
        {outOfStock ? (
          <div className="absolute top-4 left-4 z-10 bg-black text-white text-[9px] font-bold tracking-[0.2em] px-3 py-1.5 rounded-sm uppercase">
            SOLD OUT
          </div>
        ) : (
          product.stock !== undefined && product.stock < 10 && (
            <div className="absolute top-4 left-4 z-10 bg-amber-600 text-white text-[9px] font-bold tracking-[0.2em] px-3 py-1.5 rounded-sm uppercase">
              LAST {product.stock} PIECES
            </div>
          )
        )}

        {/* Favorite Icon */}
        <button 
          id={`favorite-btn-${product.id}`}
          onClick={handleFavoriteClick}
          className="absolute top-4 right-4 z-10 p-2.5 bg-white rounded-full shadow-md text-gray-500 hover:text-black hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-auto cursor-pointer"
          title={favorited ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
        </button>

        {/* Image Display */}
        <img 
          src={product.image} 
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />

        {/* Hover Overlay Systems */}
        <div className={`absolute inset-0 bg-black/10 transition-opacity duration-300 flex items-end justify-center pb-6 ${isHovered && !outOfStock ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex gap-2.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 max-w-[90%] w-full px-4">
            
            <button
              id={`quick-add-btn-${product.id}`}
              onClick={handleAddToCart}
              disabled={outOfStock}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-md text-[10px] font-bold tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer ${
                added 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-black text-white hover:bg-neutral-800 active:bg-neutral-900 shadow-md'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  ADDED
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  BAG +
                </>
              )}
            </button>

            {onQuickView && (
              <button
                id={`quick-view-btn-${product.id}`}
                onClick={handleQuickViewClick}
                className="p-3 bg-white text-black hover:bg-neutral-100 transition-colors rounded-md shadow-md cursor-pointer"
                title="Quick View details"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}

          </div>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow select-text">
        <span className="text-[9px] font-bold uppercase text-gray-400 tracking-[0.2em] mb-1.5">
          {product.category}
        </span>
        
        <h3 className="font-serif font-bold text-xs sm:text-sm text-gray-900 tracking-wider mb-2 line-clamp-1 group-hover:text-neutral-700 transition-colors">
          {product.title}
        </h3>

        <div className="flex justify-between items-baseline mt-auto pt-2 border-t border-gray-50">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-black">
            {formatPrice(product.price)}
          </span>
          <span className="text-[10px] font-sans text-gray-400 tracking-wider">
            {product.sizes && product.sizes.length > 1 ? `${product.sizes.length} SIZES` : 'ONE SIZE'}
          </span>
        </div>
      </div>

    </div>
  );
};
