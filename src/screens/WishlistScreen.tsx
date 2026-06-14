import React from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export const WishlistScreen: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart, formatPrice, setCurrentScreen, products } = useApp();

  const handleMoveToCart = (item: any) => {
    // Determine default size/color parameters
    const size = item.sizes ? item.sizes[0] : 'S';
    const color = item.colors ? item.colors[0] : '#000000';
    addToCart(item, size, color, 1);
    toggleWishlist(item); // Clears from wishlist after moving to bag
  };

  // Extract recommendations specified for Wishlist screen
  const recommendedIds = ['fluid-silk-gown', 'essential-chain'];
  const recommendations = products.filter(p => recommendedIds.includes(String(p.id)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="wishlist-screen-container">
      
      {/* Page Header */}
      <div className="text-center mb-10 select-none">
        <h1 className="font-serif font-black text-2.5xl sm:text-4xl text-gray-950 tracking-widest uppercase">
          WISHLIST COLLECTION
        </h1>
        <p className="text-xs text-gray-400 mt-2 tracking-widest uppercase font-light">
          PRE-SELECTIVE SELECTIONS RESERVED FOR LATER ({wishlist.length} ITEMS)
        </p>
      </div>

      {wishlist.length > 0 ? (
        <div className="space-y-12">
          
          {/* Saved Items List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {wishlist.map((item) => (
              <div 
                id={`wishlist-item-card-${item.id}`}
                key={item.id} 
                className="group relative bg-white border border-gray-100 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md"
              >
                
                {/* Image panel */}
                <div className="aspect-[3/4] bg-gray-50 relative overflow-hidden select-none">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  
                  {/* Floating Action Box */}
                  <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      id={`wish-remove-${item.id}`}
                      onClick={() => toggleWishlist(item)}
                      className="p-3 bg-white hover:bg-red-50 text-neutral-600 hover:text-red-500 rounded-full shadow-lg transition-all cursor-pointer"
                      title="Delete from list"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    
                    <button
                      id={`wish-move-${item.id}`}
                      onClick={() => handleMoveToCart(item)}
                      className="p-3 bg-black hover:bg-neutral-800 text-white rounded-full shadow-lg transition-all cursor-pointer"
                      title="Move to shopping bag"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-4 uppercase tracking-widest flex flex-col justify-between h-fit select-text">
                  <span className="text-[8px] font-bold text-gray-400 mb-1">{item.category}</span>
                  <h3 className="font-serif font-bold text-xs text-black border-b border-gray-50 pb-2 mb-2 line-clamp-1">{item.title}</h3>
                  
                  <div className="flex justify-between items-center select-none">
                    <p className="text-xs font-bold text-gray-900">{formatPrice(item.price)}</p>
                    <button 
                      id={`wish-move-btn-${item.id}`}
                      onClick={() => handleMoveToCart(item)}
                      className="text-[9px] font-bold tracking-widest text-black hover:text-amber-800 underline uppercase cursor-pointer"
                    >
                      MOVE TO BAG
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Boutique Recommendations inside wishlist page */}
          <section className="pt-12 border-t border-gray-100">
            <div className="text-center mb-10 select-none">
              <p className="text-[9px] uppercase font-bold tracking-[0.3em] text-gray-400">HERITAGE PAIRINGS</p>
              <h2 className="font-serif font-black text-xl sm:text-2xl text-gray-900 tracking-widest uppercase">RECOMMENDED FOR YOU</h2>
              <div className="w-10 h-[1px] bg-black mx-auto mt-3" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {recommendations.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>

        </div>
      ) : (
        <div className="text-center py-20 bg-white border border-gray-100 rounded-lg shadow-sm max-w-2xl mx-auto uppercase tracking-widest">
          <p className="font-serif text-base text-gray-400 italic">YOUR WISHLIST DRAWER IS CURRENTLY VACANT.</p>
          <button
            id="wish-continue-btn"
            onClick={() => setCurrentScreen('shop')}
            className="mt-6 inline-flex items-center gap-2.5 px-6 py-3.5 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold tracking-widest rounded transition-colors cursor-pointer"
          >
            DISCOVER PIECES
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

    </div>
  );
};
