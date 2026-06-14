import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { X, Heart, ShoppingBag, Check } from 'lucide-react';

interface QuickViewProps {
  product: Product;
  onClose: () => void;
}

export const QuickView: React.FC<QuickViewProps> = ({ product, onClose }) => {
  const { toggleWishlist, isInWishlist, addToCart, formatPrice, setCurrentScreen, setSelectedProductId } = useApp();
  
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : 'S');
  const [selectedColor, setSelectedColor] = useState(product.colors ? product.colors[0] : '#000000');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const favorited = isInWishlist(product.id);
  const outOfStock = (product.stock !== undefined && product.stock <= 0);

  const handleAddToCart = () => {
    if (outOfStock) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1500);
  };

  const handleGoToDetails = () => {
    setSelectedProductId(String(product.id));
    setCurrentScreen('product-details');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" id={`quickview-modal-${product.id}`}>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fade-in z-10 max-h-[90vh] md:max-h-[85vh]">
        
        {/* Close button */}
        <button 
          id="close-quickview-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-full transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Column 1: Image container */}
        <div className="w-full md:w-1/2 bg-gray-50 relative min-h-[300px] md:min-h-full">
          <img 
            src={product.image} 
            alt={product.title}
            className="w-full h-full object-cover aspect-square md:aspect-auto md:absolute md:inset-0"
          />
          {outOfStock && (
            <div className="absolute top-4 left-4 bg-black text-white text-[9px] font-bold tracking-widest px-3 py-1.5 uppercase rounded-sm z-10">
              SOLD OUT
            </div>
          )}
        </div>

        {/* Column 2: Specific specifications & checkout details */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col overflow-y-auto max-h-[50vh] md:max-h-full">
          
          <div className="mb-4">
            <span className="text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase">
              {product.category}
            </span>
            <h2 className="font-serif font-bold text-lg sm:text-2xl text-gray-900 tracking-wider mt-1">
              {product.title}
            </h2>
            <p className="text-base sm:text-lg font-semibold tracking-wider text-black mt-2">
              {formatPrice(product.price)}
            </p>
          </div>

          <div className="border-t border-b border-gray-100 py-4 mb-5">
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
              {product.description || "Crafted under absolute excellence featuring a delicate finish, elegant modern fitting cuts and pristine French design metrics."}
            </p>
          </div>

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-5">
              <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                Select Color Accent
              </span>
              <div className="flex gap-2.5 mt-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`w-7 h-7 rounded-full border-2 transition-all relative flex items-center justify-center cursor-pointer ${
                      selectedColor === c ? 'border-black scale-105 shadow-sm' : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: c }}
                  >
                    {selectedColor === c && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white mix-blend-difference" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2.5">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                  Select Size
                </span>
                <button 
                  onClick={handleGoToDetails}
                  className="text-[9px] font-bold tracking-widest text-gray-900 hover:underline uppercase"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    disabled={outOfStock}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-10 h-10 px-2 rounded border text-xs font-semibold tracking-wider flex items-center justify-center transition-all cursor-pointer ${
                      selectedSize === s 
                        ? 'bg-black text-white border-black' 
                        : 'bg-white text-gray-800 border-gray-200 hover:border-black'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Row: Qty & Submit Bag */}
          <div className="mt-auto space-y-3.5">
            <div className="flex gap-3">
              
              {/* Qty Selector */}
              {!outOfStock && (
                <div className="flex items-center border border-gray-200 rounded-md">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="px-3.5 py-2 hover:bg-gray-50 font-bold transition-all disabled:opacity-50 cursor-pointer"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="px-3.5 text-xs font-bold text-gray-900 min-w-5 text-center select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="px-3.5 py-2 hover:bg-gray-50 font-bold transition-all cursor-pointer"
                  >
                    +
                  </button>
                </div>
              )}

              {/* Add to Cart button */}
              <button
                id="modal-add-to-cart-btn"
                onClick={handleAddToCart}
                disabled={outOfStock}
                className={`flex-grow flex items-center justify-center gap-2.5 py-3 px-4 rounded-md text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer ${
                  outOfStock
                    ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed border border-neutral-100'
                    : added
                      ? 'bg-emerald-500 text-white'
                      : 'bg-black text-white hover:bg-neutral-800 active:bg-neutral-900 shadow-lg'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    ADDED TO SHOPPING BAG
                  </>
                ) : outOfStock ? (
                  'OUT OF STOCK'
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    ADD TO BAG
                  </>
                )}
              </button>
            </div>

            {/* Favorite toggle and detail transition */}
            <div className="flex gap-2.5">
              <button
                id="modal-wishlist-toggle-btn"
                onClick={() => toggleWishlist(product)}
                className="flex-1 flex items-center justify-center gap-2.5 border border-gray-200 hover:border-black py-3 rounded-md text-[10px] font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer"
              >
                <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
                {favorited ? 'REMOVE FROM WISHLIST' : 'SAVE TO WISHLIST'}
              </button>

              <button
                id="modal-view-details-btn"
                onClick={handleGoToDetails}
                className="flex-1 bg-gray-50 hover:bg-gray-100 border border-transparent py-3 rounded-md text-[10px] font-bold tracking-widest hover:text-black text-gray-600 transition-colors cursor-pointer text-center uppercase"
              >
                VIEW FULL DETAILS
              </button>
            </div>
          </div>

          {/* Luxury assurance details footer */}
          <p className="text-center text-[9px] text-gray-400 tracking-widest mt-5 uppercase">
            Includes complimentary signature boutique packaging & courier insurance.
          </p>

        </div>

      </div>
    </div>
  );
};
