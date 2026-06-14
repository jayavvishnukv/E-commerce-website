import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingBag, ArrowRight, Tag, Percent } from 'lucide-react';

export const CartScreen: React.FC = () => {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    formatPrice, 
    setCurrentScreen, 
    promoCode, 
    promoDiscount, 
    applyPromo 
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState(false);
  const [couponSuccess, setCouponSuccess] = useState(false);

  const subtotal = cart.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
  const discountAmount = subtotal * (promoDiscount / 100);
  const tax = (subtotal - discountAmount) * 0.12; // 12% luxury VAT
  const shipping = subtotal > 500 ? 0 : 25.00; // Free above $500
  const grandTotal = subtotal - discountAmount + tax + shipping;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(false);
    setCouponSuccess(false);

    if (applyPromo(couponInput)) {
      setCouponSuccess(true);
      setCouponInput('');
    } else {
      setCouponError(true);
    }
  };

  const handleProceedToCheckout = () => {
    setCurrentScreen('checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="cart-screen-container">
      
      {/* Header */}
      <div className="text-center mb-10 select-none">
        <h1 className="font-serif font-black text-2.5xl sm:text-4xl text-gray-950 tracking-widest uppercase">
          SHOPPING BAG
        </h1>
        <p className="text-xs text-gray-400 mt-2 tracking-widest uppercase font-light">
          YOUR SELECTIONS READY FOR REGISTER CHECKOUT ({cart.length} ITEMS)
        </p>
      </div>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Items List (Lg: 7/12) */}
          <div className="lg:col-span-8 space-y-6">
            
            {cart.map((item, index) => {
              const itemTotal = item.product.price * item.quantity;
              return (
                <div 
                  id={`cart-item-${item.product.id}-${index}`}
                  key={`${item.product.id}-${index}`}
                  className="flex flex-col sm:flex-row gap-6 bg-white border border-gray-100 p-5 rounded-lg shadow-sm"
                >
                  {/* Item Image */}
                  <div className="w-full sm:w-28 aspect-[3/4] sm:h-36 rounded-md bg-gray-50 overflow-hidden shrink-0 select-none">
                    <img 
                      src={item.product.image} 
                      alt={item.product.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                    />
                  </div>

                  {/* Informational content & increment selectors */}
                  <div className="flex-grow flex flex-col justify-between uppercase tracking-widest">
                    
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[8px] font-bold text-gray-400">{item.product.category}</span>
                          <h3 className="font-serif font-bold text-xs sm:text-sm text-black mt-0.5 select-text">
                            {item.product.title}
                          </h3>
                        </div>
                        
                        <button
                          id={`cart-remove-${item.product.id}`}
                          onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                          className="p-1.5 hover:bg-red-50 text-neutral-400 hover:text-red-500 rounded-full transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Selected Attributes labels */}
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[9px] font-semibold text-gray-500 mt-2.5">
                        <span className="flex items-center gap-1.5">
                          SIZE: <strong className="text-black">{item.selectedSize || 'S'}</strong>
                        </span>
                        {item.selectedColor && (
                          <span className="flex items-center gap-1.5">
                            COLOR: 
                            <span 
                              className="w-2.5 h-2.5 rounded-full border border-gray-300" 
                              style={{ backgroundColor: item.selectedColor }} 
                            />
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Increments + Total row */}
                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50 select-none">
                      
                      {/* Interactive click counter */}
                      <div className="flex items-center border border-gray-200 rounded">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                          className="px-2.5 py-1 hover:bg-gray-50 font-black cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-3 text-[10px] font-bold text-gray-900 min-w-4 text-center font-sans">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                          className="px-2.5 py-1 hover:bg-gray-50 font-black cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      {/* Pricing results */}
                      <div className="text-right select-text">
                        <span className="text-[9px] text-gray-400 block font-medium">UNIT: {formatPrice(item.product.price)}</span>
                        <span className="text-xs sm:text-sm font-bold text-black mt-0.5 block">{formatPrice(itemTotal)}</span>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}

          </div>

          {/* Column 2: Checkout Summary drawer (Lg: 4/12) */}
          <div className="lg:col-span-4 select-none">
            
            <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm uppercase tracking-widest sticky top-24">
              <h3 className="font-serif font-black text-sm text-gray-950 border-b border-gray-100 pb-4 mb-4">
                BAG SUMMARY
              </h3>

              <div className="space-y-3.5 text-xs pb-4 border-b border-gray-100 select-text">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>SUBTOTAL</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-extrabold text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <Percent className="w-3.5 h-3.5" /> 
                      DEDUCTION ({promoDiscount}%)
                    </span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-500 font-medium">
                  <span>ESTIMATED VAT (12%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>COURIER SHIPPING</span>
                  <span>{shipping === 0 ? 'COMPLEMENTARY' : formatPrice(shipping)}</span>
                </div>
              </div>

              {/* Grand Total output with large readable values */}
              <div className="flex justify-between items-baseline pt-4 mb-6 select-text">
                <span className="font-serif font-black text-sm text-gray-990">TOTAL AMOUNT</span>
                <span className="text-lg sm:text-xl font-black text-black font-sans">{formatPrice(grandTotal)}</span>
              </div>

              {/* Coupon inputs block */}
              <div className="mb-6">
                <span className="text-[9px] font-bold tracking-[0.25em] text-gray-400 block mb-2">PROMOTIONAL CODE</span>
                
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input 
                    id="coupon-code-input"
                    type="text" 
                    placeholder="e.g. LUMIERE20"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-grow bg-gray-50 focus:bg-white border border-gray-250 focus:border-black rounded px-3 py-2 text-[10px] font-bold tracking-widest uppercase focus:outline-none"
                  />
                  <button 
                    id="apply-coupon-btn"
                    type="submit"
                    className="px-4 py-2 bg-neutral-900 hover:bg-black text-white text-[9px] font-bold tracking-widest rounded uppercase cursor-pointer"
                  >
                    APPLY
                  </button>
                </form>

                {couponError && (
                  <p className="text-[9px] text-red-500 font-bold mt-1.5">
                    ✗ Invalid promotional key code. Try 'LUMIERE20' for 20% off.
                  </p>
                )}

                {promoCode ? (
                  <p className="text-[9px] text-emerald-600 font-bold mt-1.5 flex items-center gap-1">
                    ✓ COUPON KEY CODE [{promoCode}] SUCCESSFULLY APPLIED!
                  </p>
                ) : (
                  <p className="text-[8px] text-gray-400 mt-2 font-medium">
                    *Tip: Key code "LUMIERE20" can be entered above.
                  </p>
                )}
              </div>

              {/* CTA Continue */}
              <button
                id="cart-checkout-cta"
                onClick={handleProceedToCheckout}
                className="w-full flex items-center justify-center gap-2.5 bg-black hover:bg-neutral-800 active:bg-neutral-900 text-white font-bold py-4 rounded text-xs tracking-[0.2em] shadow-lg cursor-pointer"
              >
                PROCEED TO CHECKOUT
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[8.5px] text-center text-gray-400 tracking-widest mt-4">
                Secure transaction logs powered by verified credit check encryptions.
              </p>
            </div>

          </div>

        </div>
      ) : (
        <div className="text-center py-20 bg-white border border-gray-150 rounded-lg shadow-sm max-w-2xl mx-auto uppercase tracking-widest">
          <p className="font-serif text-base text-gray-400 italic">YOUR SHOPPING BAG IS CURRENTLY VACANT.</p>
          <button
            id="cart-continue-shopping-btn"
            onClick={() => setCurrentScreen('shop')}
            className="mt-6 inline-flex items-center gap-2.5 px-6 py-3.5 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold tracking-widest rounded transition-colors cursor-pointer"
          >
            DISCOVER CATALOG
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

    </div>
  );
};
