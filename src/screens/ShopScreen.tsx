import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { QuickView } from '../components/QuickView';
import { Product } from '../types';
import { SlidersHorizontal, Search, X, Check, ArrowUpDown } from 'lucide-react';

export const ShopScreen: React.FC = () => {
  const { products, formatPrice, setSelectedProductId, setCurrentScreen } = useApp();
  
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<number>(1500);
  const [sortBy, setSortBy] = useState<'featured' | 'low-high' | 'high-low' | 'rating'>('featured');

  const categories = ['All', 'Outerwear', 'Dresses', 'Tops', 'Pants', 'Accessories'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'One Size'];

  // Handle live filtered products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search query filter
        const matchesSearch = searchQuery
          ? p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
          : true;

        // Category filter
        const matchesCategory = selectedCategory === 'All' 
          ? true 
          : p.category.toLowerCase() === selectedCategory.toLowerCase();

        // Size filter
        const matchesSize = selectedSize 
          ? p.sizes?.includes(selectedSize) 
          : true;

        // Price range filter
        const matchesPrice = p.price <= priceRange;

        return matchesSearch && matchesCategory && matchesSize && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'low-high') return a.price - b.price;
        if (sortBy === 'high-low') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        return 0; // Featured retains default dataset ordering
      });
  }, [products, searchQuery, selectedCategory, selectedSize, priceRange, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSize(null);
    setPriceRange(1500);
    setSortBy('featured');
  };

  const handleProductCardClick = (productId: string | number) => {
    setSelectedProductId(String(productId));
    setCurrentScreen('product-details');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="shop-screen-container">
      
      {/* Intro header */}
      <div className="text-center mb-10 select-none">
        <h1 className="font-serif font-black text-2.5xl sm:text-4xl text-gray-950 tracking-widest uppercase">
          SHOP THE DIRECTORY
        </h1>
        <p className="text-xs text-gray-400 mt-2 tracking-widest uppercase font-light">
          ARTISANAL DESIGN FOR RIGID SOPHISTICATION
        </p>
      </div>

      {/* Control bar: Search, filters button, and active Category list */}
      <div className="flex flex-col md:flex-row gap-5 justify-between items-center bg-white p-4 sm:p-5 rounded-xl border border-gray-100 shadow-sm mb-8 select-none">
        
        {/* Search Input bar */}
        <div className="relative w-full md:w-96 flex items-center border-b border-gray-200 focus-within:border-black transition-colors">
          <Search className="absolute left-1 w-4 h-4 text-gray-400" />
          <input 
            id="shop-search-bar-input"
            type="text"
            placeholder="Search our catalog..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent pl-7 pr-4 py-2 text-xs font-semibold uppercase tracking-wider focus:outline-none"
          />
          {searchQuery && (
            <button id="clear-search-btn" onClick={() => setSearchQuery('')} className="p-1 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full cursor-pointer">
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Categories Pill selection */}
        <div className="flex gap-2 max-w-full overflow-x-auto hide-scrollbar pb-1.5 md:pb-0 shrink-0">
          {categories.map((cat) => (
            <button
              id={`cat-pill-${cat.toLowerCase()}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-black text-white shadow-sm' 
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-black border border-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filter Drawer Toggle & Sort selection combo */}
        <div className="flex w-full md:w-auto justify-between gap-3 shrink-0">
          
          <button
            id="filter-drawer-open-btn"
            onClick={() => setMobileFiltersOpen(true)}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 border border-neutral-200 hover:border-black hover:bg-white rounded-md text-xs font-bold tracking-wider transition-colors cursor-pointer uppercase text-gray-700"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Sort & Custom Filters
          </button>

          {filteredProducts.length !== products.length && (
            <button
              id="shop-reset-filters-btn"
              onClick={resetFilters}
              className="px-3.5 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-[10px] font-bold tracking-wider rounded-md transition-colors cursor-pointer uppercase"
            >
              RESET
            </button>
          )}
        </div>

      </div>

      <div className="flex gap-10">
        
        {/* Desktop Left-Hand Filter panel (Sticky) */}
        <aside className="hidden lg:block w-64 uppercase tracking-widest shrink-0 border border-gray-100 bg-white p-6 rounded-lg shadow-sm h-fit sticky top-24 select-none">
          <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-6">
            <h3 className="font-bold text-[10px] tracking-widest text-neutral-400">FILTER RESULTS</h3>
            <button id="aside-reset-btn" onClick={resetFilters} className="text-[9px] hover:underline cursor-pointer">CLEAR ALL</button>
          </div>

          {/* Sort By section */}
          <div className="mb-6">
            <span className="font-bold text-[10px] tracking-widest text-neutral-400 block mb-3">SORT ALGORITHM</span>
            <div className="space-y-2">
              {[
                { id: 'featured', label: 'FEATURED' },
                { id: 'low-high', label: 'PRICE: LOW TO HIGH' },
                { id: 'high-low', label: 'PRICE: HIGH TO LOW' },
                { id: 'rating', label: 'MOST POPULAR' },
              ].map((s) => (
                <button
                  id={`sort-${s.id}`}
                  key={s.id}
                  onClick={() => setSortBy(s.id as any)}
                  className={`flex items-center gap-2 text-[10px] font-medium tracking-widest w-full text-left py-1 cursor-pointer transition-colors ${
                    sortBy === s.id ? 'text-black font-extrabold' : 'text-gray-400 hover:text-black'
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${sortBy === s.id ? 'bg-black' : 'bg-transparent'}`} />
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sizing grid */}
          <div className="mb-6">
            <span className="font-bold text-[10px] tracking-widest text-neutral-400 block mb-3">WORK SIZE</span>
            <div className="grid grid-cols-3 gap-1.5">
              {sizes.map((s) => (
                <button
                  id={`filter-size-${s.replace(' ', '-')}`}
                  key={s}
                  onClick={() => setSelectedSize(selectedSize === s ? null : s)}
                  className={`py-1.5 border text-[9px] font-bold tracking-wider rounded text-center transition-all cursor-pointer ${
                    selectedSize === s 
                      ? 'bg-black border-black text-white' 
                      : 'border-gray-200 hover:border-black text-gray-500 hover:text-black bg-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-3">
              <span className="font-bold text-[10px] tracking-widest text-neutral-400">PRICE CEILING</span>
              <span className="text-[10px] font-extrabold text-black">{formatPrice(priceRange)}</span>
            </div>
            <input 
              id="aside-price-slider"
              type="range" 
              min="100" 
              max="1500" 
              step="50"
              value={priceRange} 
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-black cursor-ew-resize bg-neutral-100 rounded-lg appearance-none h-1.5"
            />
            <div className="flex justify-between text-[8px] text-gray-400 font-bold mt-1">
              <span>$100.00</span>
              <span>$1,500.00</span>
            </div>
          </div>
        </aside>

        {/* Primary Product Grid stage */}
        <section className="flex-grow">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((p) => (
                <div 
                  key={p.id}
                  onClick={() => handleProductCardClick(p.id)}
                  className="cursor-pointer"
                >
                  <ProductCard 
                    product={p} 
                    onQuickView={(p) => setSelectedQuickViewProduct(p)} 
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white border border-gray-100 rounded-lg shadow-sm">
              <p className="font-serif text-lg text-gray-400 italic">No boutique products match your selected parameters.</p>
              <button 
                id="empty-reset-btn"
                onClick={resetFilters}
                className="mt-6 px-6 py-3 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold tracking-widest uppercase transition-colors rounded-sm cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>

      </div>

      {/* Slide-out Mobile Filter Drawer Panel */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex" id="mobile-filter-drawer">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={() => setMobileFiltersOpen(false)}></div>
          
          <div className="relative flex-1 flex flex-col justify-between max-w-sm w-full bg-white p-6 shadow-2xl ml-auto uppercase tracking-widest select-none">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-6">
                <h3 className="font-bold text-[11px] tracking-widest text-black">CUSTOM FILTERS</h3>
                <button 
                  id="close-mobile-filter-btn"
                  onClick={() => setMobileFiltersOpen(false)} 
                  className="p-1.5 bg-neutral-50 hover:bg-neutral-100 border border-neutral-100 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Mobile Sorting */}
              <div className="mb-6">
                <span className="font-bold text-[10px] tracking-widest text-neutral-400 block mb-3">SORT ALGORITHM</span>
                <div className="space-y-2">
                  {[
                    { id: 'featured', label: 'FEATURED' },
                    { id: 'low-high', label: 'PRICE: LOW TO HIGH' },
                    { id: 'high-low', label: 'PRICE: HIGH TO LOW' },
                    { id: 'rating', label: 'MOST POPULAR' },
                  ].map((s) => (
                    <button
                      id={`mob-sort-${s.id}`}
                      key={s.id}
                      onClick={() => setSortBy(s.id as any)}
                      className={`flex items-center gap-2 text-[10px] font-medium tracking-widest py-1 cursor-pointer transition-colors ${
                        sortBy === s.id ? 'text-black' : 'text-gray-400'
                      }`}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${sortBy === s.id ? 'bg-black' : 'bg-transparent'}`} />
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Sizes */}
              <div className="mb-6">
                <span className="font-bold text-[10px] tracking-widest text-neutral-400 block mb-3">WORK SIZE</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {sizes.map((s) => (
                    <button
                      id={`mob-size-${s.replace(' ', '-')}`}
                      key={s}
                      onClick={() => setSelectedSize(selectedSize === s ? null : s)}
                      className={`py-2 border text-[9px] font-bold tracking-wider rounded text-center transition-all cursor-pointer ${
                        selectedSize === s 
                          ? 'bg-black border-black text-white' 
                          : 'border-gray-200 text-gray-500 bg-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Slider */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-[10px] tracking-widest text-neutral-400">PRICE CEILING</span>
                  <span className="text-[10px] font-extrabold text-black">{formatPrice(priceRange)}</span>
                </div>
                <input 
                  id="mobile-price-slider"
                  type="range" 
                  min="100" 
                  max="1500" 
                  step="50"
                  value={priceRange} 
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-black cursor-ew-resize bg-neutral-100 rounded-lg appearance-none h-1.5"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex gap-3">
              <button
                id="mobile-filter-clear-btn"
                onClick={resetFilters}
                className="flex-1 py-3 bg-neutral-100 text-neutral-800 text-[10px] font-bold tracking-widest rounded-md uppercase"
              >
                Clear
              </button>
              <button
                id="mobile-filter-apply-btn"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-3 bg-black text-white text-[10px] font-bold tracking-widest rounded-md uppercase"
              >
                Apply
              </button>
            </div>
          </div>

        </div>
      )}

      {/* Quick View Popup Modal overlays */}
      {selectedQuickViewProduct && (
        <QuickView 
          product={selectedQuickViewProduct} 
          onClose={() => setSelectedQuickViewProduct(null)} 
        />
      )}

    </div>
  );
};
