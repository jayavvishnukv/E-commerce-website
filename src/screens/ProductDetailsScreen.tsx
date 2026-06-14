import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { initialReviews } from '../data';
import { ProductCard } from '../components/ProductCard';
import { Star, Truck, ShieldCheck, Heart, ShoppingBag, Plus, Minus, ArrowLeft, Send, X } from 'lucide-react';

export const ProductDetailsScreen: React.FC = () => {
  const { 
    products, 
    selectedProductId, 
    setSelectedProductId, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    formatPrice 
  } = useApp();

  const product = products.find(p => p.id === selectedProductId) || products[0];

  // Large set of detail sub-images specified for Sculpted Wool Blazer
  const initialThumbnails = [
    product.image,
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA9e_AYAEGujOuHI6iGpMqh8Jcq0OaPohEHX5C-ymI2l94XH3k7qgHrCCZMYfYJZhbscdHnqNIIesNQ0Uxiatef2Ij9cGmc0Qfm_QiVV9nPxNOgmbNxlc6eiV0JapBfy5fGo_KHdbR9St7MmlxguBrUcSVb5sz7OQwNaYYA3468DIJOGOGByi2g4d4yL_bUL26gbAv_67BtPphnvJ31H-SfbqeXWDTqDJGQ4dFdY4C3hEH4naQi6YwVwJTZlc4mxIkj9aB3vvmFzDU',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCZ_3GSZ5lz92Qe0wvS6G9e3J7x4wLY23J7rbn89qrwCxUmKyX5xvAiVf2PLRswBg-SxyDlXANPnwkC2Jo3gvUj1SDgD7RayZjzRkmn8usvrL8KGlRpYFHfb1TjygCucEbhizzl6va98oI7Y1DAnrRvfGo7JQw7aaL2pl7cQhBuEH5kk6hOn0yoS4J4BM5XwsY9U4jh4KbNeKPxERNnEXMj5OqNAwyO2ETt8LkHx-2NvyZy5Iv0jH9O2BFotnaXRGHF1ywU2c5q1Ks',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD9nung-GWjJ_3GtTywSW6scl6u6Qwd1CU7iWnSBCjUsuXfMf5pKksSNNNNGF0tt19gTs5bxrN1C-ySTDfbqZB4izmQu4hn_wCDj4Gxq_u8m6pkTt6YDSaVn1aU0lMFqRHqsyhMDKgKaJVBg4ux1blT1PS94-IIb1-0GJTSbnnK3QG-tpKvtzHGHbMrWyBzYkGpDFyulFC8uINl_PvDCbFdCoAVkGukqaeHPvISlB7u3tIri5lsTADR2TdhaOT64RyDa4T2Z4wdh08',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC-eTLTGBk0BpbnI_oM4D9aqRr20SdVci24ofFSlKko2_uZzbfhyXKcx_yv-j5rJIdMVd1Od3TbAX_IQbhuPVkeAf9lBfrPLAtS9J9nQH2PXOMFYSbZWdKJU11RH4J-SjmuGd-0JJ4fibdaEhF1DSAnvkdUdHcRdp2y_9LhqKy4ynd1oa9hlLKBFdqupooxM3r_-fpg25ZIx4adYjqTSvsv0T3NC6i4gcCoKigm1m73-7GY2EapcAgGSc-1JLoj5eXaTpMY4BXBuss'
  ];

  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : 'S');
  const [selectedColor, setSelectedColor] = useState(product.colors ? product.colors[0] : '#000000');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  
  // Collapse switches
  const [infoDrawerOpen, setInfoDrawerOpen] = useState(true);
  const [shippingDrawerOpen, setShippingDrawerOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Write a Review State
  const [reviews, setReviews] = useState(initialReviews);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewContent, setReviewContent] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const favorited = isInWishlist(product.id);
  const outOfStock = (product.stock !== undefined && product.stock <= 0);

  // Style With related products specified
  const relatedIds = ['wide-leg-wool-trouser', 'silk-satin-camisole', 'architectural-heel', 'minimalist-tote'];
  const relatedProducts = products.filter(p => relatedIds.includes(String(p.id)));

  const handleAddToCart = () => {
    if (outOfStock) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewContent.trim()) return;

    const newReview = {
      id: Date.now(),
      author: reviewAuthor.toUpperCase().trim(),
      rating: reviewRating,
      content: `"${reviewContent.trim()}"`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase(),
      verified: true
    };

    setReviews(prev => [newReview, ...prev]);
    setReviewAuthor('');
    setReviewContent('');
    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
    }, 4500);
  };

  const handleRelatedClick = (id: string | number) => {
    setSelectedProductId(String(id));
    setActiveImage(products.find(p => p.id === id)?.image || '');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="product-details-container">
      
      {/* Return cursor link */}
      <button 
        id="back-to-shop-btn"
        onClick={() => setSelectedProductId('')} 
        className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase hover:text-black text-gray-500 mb-8 cursor-pointer select-none"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to Catalog
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        
        {/* Column 1: Thumbnails Strip + Master Stage View (Lg: 7/12) */}
        <div className="lg:col-span-7 flex flex-col md:flex-row gap-4 select-none">
          
          {/* Vertical thumbnails panel drawer */}
          <div className="flex md:flex-col gap-3.5 order-2 md:order-1 overflow-x-auto md:overflow-x-visible shrink-0 pb-2 md:pb-0">
            {initialThumbnails.map((thumb, index) => (
              <button
                id={`thumb-btn-${index}`}
                key={index}
                onClick={() => setActiveImage(thumb)}
                className={`w-16 h-20 md:w-20 md:h-24 rounded border overflow-hidden transition-all shrink-0 cursor-pointer ${
                  activeImage === thumb ? 'border-black ring-2 ring-neutral-200' : 'border-gray-200 hover:border-black'
                }`}
              >
                <img 
                  src={thumb} 
                  alt={`Detail View ${index + 1}`} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover" 
                />
              </button>
            ))}
          </div>

          {/* Large primary presentation image */}
          <div className="flex-grow aspect-[3/4] bg-neutral-50 border border-neutral-100 rounded-lg overflow-hidden order-1 md:order-2 relative">
            <img 
              id="details-large-image"
              src={activeImage} 
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-700 hover:scale-105" 
            />
            {outOfStock && (
              <div className="absolute top-4 left-4 bg-black text-white text-[10px] font-bold tracking-widest px-4 py-2 uppercase z-10 select-none">
                SOLD OUT
              </div>
            )}
          </div>

        </div>

        {/* Column 2: Specific product control block (Lg: 5/12) */}
        <div className="lg:col-span-5 flex flex-col uppercase tracking-widest">
          
          {/* Title Segment */}
          <div className="border-b border-gray-100 pb-5 mb-5 select-text">
            <div className="flex justify-between items-baseline">
              <span className="text-[10px] font-bold text-gray-400 tracking-[0.25em]">{product.category}</span>
              <span className="text-[10px] font-bold text-emerald-600 tracking-[0.2em]">{product.stock && product.stock > 0 ? 'AVAILABLE STOCK' : 'PRE-ORDER'}</span>
            </div>
            <h1 className="font-serif font-black text-xl sm:text-3xl text-gray-950 tracking-wider mt-1.5 mb-2">
              {product.title}
            </h1>
            
            {/* Reviews overview */}
            <div className="flex items-center gap-1 mt-1 font-sans">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-[11px] font-bold text-gray-800 tracking-wider ml-1.5 pt-0.5 lowercase font-sans">
                {product.rating || '4.9'} rating ({reviews.length} VERIFIED REVIEWS)
              </span>
            </div>

            <p className="text-lg sm:text-xl font-bold tracking-wider text-black mt-4 font-sans not-italic">
              {formatPrice(product.price)}
            </p>
          </div>

          {/* Description summary */}
          <p className="normal-case text-xs sm:text-sm text-gray-500 leading-relaxed font-light mb-6 select-text">
            {product.description || "Uncompromised elegance in structural tailoring. Crafted from double-weight fibers that hold form perfectly, delivering the signature refined profile LUMIÈRE is celebrated for."}
          </p>

          {/* Colors Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-5 select-none">
              <span className="text-[10px] font-bold tracking-[0.25em] text-gray-400">SELECT ACCENT COLOR</span>
              <div className="flex gap-3 mt-3">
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

          {/* Sizing selector along with popup guide */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-6 select-none">
              <div className="flex justify-between items-baseline mb-2.5">
                <span className="text-[10px] font-bold tracking-[0.25em] text-gray-400">SELECT SIZE</span>
                <button 
                  id="size-guide-toggle-btn"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-[9px] font-bold underline hover:text-amber-800 text-black cursor-pointer"
                >
                  BOUTIQUE SIZE LEDGER
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    disabled={outOfStock}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-11 h-11 px-3 rounded border text-xs font-bold tracking-wider flex items-center justify-center transition-all cursor-pointer ${
                      selectedSize === s 
                        ? 'bg-black border-black text-white' 
                        : 'bg-white border-gray-250 text-gray-800 hover:border-black'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Row: Qty incrementer + Add to Bag & Add to Wishlist */}
          <div className="space-y-4 mb-8 select-none">
            <div className="flex gap-3">
              
              {/* Qty incrementer block */}
              {!outOfStock && (
                <div className="flex items-center border border-gray-200 rounded-md">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="px-3.5 py-2.5 hover:bg-gray-50 font-black text-sm select-none cursor-pointer"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-bold text-gray-900 min-w-6 text-center select-none font-sans">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="px-3.5 py-2.5 hover:bg-gray-50 font-black text-sm select-none cursor-pointer"
                  >
                    +
                  </button>
                </div>
              )}

              {/* Cart action */}
              <button
                id="details-add-to-cart-btn"
                onClick={handleAddToCart}
                disabled={outOfStock}
                className={`flex-grow flex items-center justify-center gap-2.5 py-4 px-6 rounded-md text-xs font-bold tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                  outOfStock
                    ? 'bg-neutral-100 text-neutral-400 border border-neutral-100 cursor-not-allowed'
                    : added
                      ? 'bg-emerald-500 text-white'
                      : 'bg-black text-white hover:bg-neutral-800 active:bg-neutral-900 shadow-xl'
                }`}
              >
                {added ? (
                  'ITEM PLACED IN BAG'
                ) : outOfStock ? (
                  'CURRENTLY OUT OF STOCK'
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    ADD TO BAG
                  </>
                )}
              </button>

            </div>

            {/* Favorite toggle button with state highlight */}
            <button
              id="details-wishlist-toggle-btn"
              onClick={() => toggleWishlist(product)}
              className="w-full flex items-center justify-center gap-2.5 border border-gray-200 hover:border-black py-4 rounded-md text-[10px] font-bold tracking-[0.25em] transition-all cursor-pointer bg-white"
            >
              <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
              {favorited ? 'REMOVE FROM WISHLIST' : 'SAVE TO ATELIER WISHLIST'}
            </button>
          </div>

          {/* Premium attributes collapsibles */}
          <div className="border-t border-gray-100 select-none">
            
            {/* Spec items list */}
            <div className="border-b border-gray-100">
              <button
                id="accordion-specs-btn"
                onClick={() => setInfoDrawerOpen(!infoDrawerOpen)}
                className="w-full py-4 flex justify-between items-center text-[10px] font-bold tracking-[0.25em] text-gray-900 hover:text-amber-800 cursor-pointer"
              >
                SPECIFICATIONS & CERTIFICATES
                <span>{infoDrawerOpen ? '-' : '+'}</span>
              </button>
              {infoDrawerOpen && (
                <ul className="normal-case pb-4 pl-4 space-y-1.5 text-xs text-gray-500 leading-relaxed font-light list-disc">
                  {product.details?.map((li, i) => (
                    <li key={i}>{li}</li>
                  )) || (
                    <>
                      <li>85% Certified virgin fibers, 15% Mulberry silk sheen trim</li>
                      <li>Double breasted reinforced buttons</li>
                      <li>Includes anti-dust storage hangar with wood support</li>
                      <li>Dry clean only in certified organic boutiques</li>
                    </>
                  )}
                </ul>
              )}
            </div>

            {/* Boutique Returns policies */}
            <div className="border-b border-gray-150">
              <button
                id="accordion-shipping-btn"
                onClick={() => setShippingDrawerOpen(!shippingDrawerOpen)}
                className="w-full py-4 flex justify-between items-center text-[10px] font-bold tracking-[0.25em] text-gray-900 hover:text-amber-800 cursor-pointer"
              >
                SHIPPING & COMMONLY EXCHANGES
                <span>{shippingDrawerOpen ? '-' : '+'}</span>
              </button>
              {shippingDrawerOpen && (
                <div className="normal-case text-xs text-gray-500 leading-relaxed font-light space-y-3 pb-4">
                  <p>
                    <strong>Complementary Express Courier:</strong> Enjoy fully covered transit insurance with tracking numbers provided within 24 hours of package completion. Expected delivery scales to 3-5 operational business days.
                  </p>
                  <p>
                    <strong>Exchanges Protocol:</strong> Boutique exchanges are provided on pristine unaltered items with tags securely attached. Register requests within 14 days of package verification checks.
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Style With section specified */}
      <section className="py-16 border-t border-gray-100">
        <div className="text-center mb-10 select-none">
          <p className="text-[9px] uppercase font-bold tracking-[0.3em] text-gray-400">WARDROBE COORDINATE</p>
          <h2 className="font-serif font-black text-xl sm:text-2xl text-gray-900 tracking-widest uppercase">STYLE WITH</h2>
          <div className="w-10 h-[1px] bg-black mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((p) => (
            <div 
              key={p.id}
              onClick={() => handleRelatedClick(p.id)}
              className="cursor-pointer"
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Complete Customer Review block containing interactive 'WRITE A REVIEW' form */}
      <section className="py-16 border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Column 1: Ratings overview indicators */}
          <div>
            <h3 className="font-serif font-black text-lg text-gray-950 tracking-wider uppercase mb-5">
              CUSTOMER TESTIMONIALS
            </h3>
            
            <div className="bg-neutral-50 p-6 rounded-lg select-none">
              <div className="flex items-baseline gap-2">
                <span className="text-3.5xl font-black font-serif text-black">4.9</span>
                <span className="text-xs text-gray-400 tracking-wider">OUT OF 5 STARS</span>
              </div>
              
              <div className="flex items-center text-amber-500 mt-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>

              {/* Simple distribution graph rows */}
              <div className="space-y-2 mt-4 font-sans text-[11px] text-gray-500 font-medium">
                <div className="flex items-center gap-2">
                  <span className="w-8">5 Star</span>
                  <div className="flex-grow bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-black h-full rounded-full" style={{ width: '92%' }}></div>
                  </div>
                  <span className="w-8 text-right">92%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-8">4 Star</span>
                  <div className="flex-grow bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-black h-full rounded-full" style={{ width: '8%' }}></div>
                  </div>
                  <span className="w-8 text-right">8%</span>
                </div>
                <div className="flex items-center gap-2 opacity-30">
                  <span className="w-8">3 Star</span>
                  <div className="flex-grow bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-black h-full rounded-full" style={{ width: '0%' }}></div>
                  </div>
                  <span className="w-8 text-right">0%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Reviews feed scrolls */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase mb-5">
              VERIFIED HISTORIES
            </h4>
            
            {/* Review form submissions displays */}
            <div className="space-y-6 max-h-[360px] overflow-y-auto pr-4 select-text">
              {reviews.map((r) => (
                <div key={r.id} className="border-b border-gray-100 pb-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-black">{r.author}</span>
                      {r.verified && (
                        <span className="text-[8px] bg-emerald-50 text-emerald-800 font-bold tracking-widest px-2 py-0.5 rounded ml-2 uppercase">
                          VERIFIED PURCHASE
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] font-bold text-gray-400 tracking-wider">{r.date}</span>
                  </div>
                  
                  <div className="flex text-amber-500 mb-2 font-sans">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
                    ))}
                  </div>

                  <p className="normal-case text-xs text-gray-500 italic font-serif leading-relaxed">
                    {r.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Form writing drawer */}
            <div className="mt-8 border-t border-gray-100 pt-8 uppercase tracking-wider">
              <h5 className="text-[10px] font-bold tracking-[0.25em] text-neutral-400 mb-4">SUBMIT YOUR FEEDBACK</h5>
              
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                    <label className="text-[8px] font-bold text-gray-400">YOUR FULL NAME</label>
                    <input 
                      id="review-author-input"
                      type="text" 
                      required
                      placeholder="e.g. MARCUS CHEN" 
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      className="bg-transparent text-xs font-semibold tracking-wider p-1 focus:outline-none uppercase"
                    />
                  </div>
                  
                  <div className="flex flex-col border-b border-gray-200 py-1">
                    <label className="text-[8px] font-bold text-gray-400 select-none">STAR SPECIFICATION</label>
                    <div className="flex gap-1.5 mt-1 select-none">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          id={`star-select-${val}`}
                          key={val}
                          type="button"
                          onClick={() => setReviewRating(val)}
                          className="text-amber-500 hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                        >
                          <Star className={`w-4 h-4 ${reviewRating >= val ? 'fill-amber-500' : ''}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                  <label className="text-[8px] font-bold text-gray-400">REVIEW CONTENT</label>
                  <textarea 
                    id="review-content-input"
                    required
                    placeholder="DESCRIBE SILHOUETTE, DAPE, MATERIAL FEELING..."
                    rows={2}
                    value={reviewContent}
                    onChange={(e) => setReviewContent(e.target.value)}
                    className="bg-transparent text-xs font-semibold tracking-wider p-1 focus:outline-none normal-case leading-relaxed"
                  />
                </div>

                <button
                  id="submit-review-btn"
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold tracking-widest rounded transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  SUBMIT FEEDBACK RECORD
                </button>
              </form>

              {reviewSubmitted && (
                <p className="text-[10px] text-emerald-600 mt-2 tracking-wide font-bold animate-fade-in uppercase">
                  ✓ Review appended to live boutique scroll list. Thank you for your registry support.
                </p>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* Boutique Sizing ledger overlay popup */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSizeGuideOpen(false)}></div>
          <div className="bg-white rounded-lg shadow-2xl p-6 sm:p-8 max-w-sm w-full relative z-10 animate-fade-in select-text">
            <button 
              id="close-size-guide-btn"
              onClick={() => setSizeGuideOpen(false)} 
              className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-full cursor-pointer"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
            <h3 className="font-serif font-black text-base text-gray-950 tracking-wider uppercase mb-4">SARTORIAL SIZE GUIDE</h3>
            
            <table className="w-full text-left font-sans text-xs border-collapse uppercase text-gray-600">
              <thead>
                <tr className="border-b border-gray-200 text-gray-400 font-bold">
                  <th className="py-2.5">BOOTIQUE SIZES</th>
                  <th className="py-2.5">US SIZE</th>
                  <th className="py-2.5">CHEST MEASURES</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-2 font-bold text-gray-900">XS</td>
                  <td className="py-2">0 - 2</td>
                  <td className="py-2">32" - 33"</td>
                </tr>
                <tr>
                  <td className="py-2 font-bold text-gray-900">S</td>
                  <td className="py-2">4 - 6</td>
                  <td className="py-2">34" - 35"</td>
                </tr>
                <tr>
                  <td className="py-2 font-bold text-gray-900">M</td>
                  <td className="py-2">8 - 10</td>
                  <td className="py-2">36" - 37"</td>
                </tr>
                <tr>
                  <td className="py-2 font-bold text-gray-900">L</td>
                  <td className="py-2">12 - 14</td>
                  <td className="py-2">38" - 40"</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
