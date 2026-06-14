import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { QuickView } from '../components/QuickView';
import { Product } from '../types';
import { ArrowLeft, ArrowRight, Star, Clock, ShoppingBag } from 'lucide-react';

const testimonials = [
  {
    name: "Alexa Vogue",
    quote: "LUMIÈRE bridges the gap between classic craftsmanship and modern sculptural geometry like no other label today. A revelation.",
    title: "Senior Fashion Editor",
    stars: 5,
    verified: true
  },
  {
    name: "Marcus Chen",
    quote: "The wool overcoats are unbelievably structured. It's structural architecture in high sartorial form. Exquisite silhouettes.",
    title: "Artistic Director, Studio-M",
    stars: 5,
    verified: true
  },
  {
    name: "Sara Blakely",
    quote: "Outstanding customer consultation, impeccable shipping boxes, and luxurious fabrics. Lumière is my standard for elegance.",
    title: "Sartorial Collector",
    stars: 5,
    verified: true
  }
];

export const HomeScreen: React.FC = () => {
  const { products, setCurrentScreen, setSelectedProductId } = useApp();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);

  // Extract the specific 4 trending products
  const trendingIds = ['monochrome-silk-dress', 'sculpted-wool-blazer', 'structural-leather-boot', 'cashmere-seamless-knit'];
  const trendingProducts = products.filter(p => trendingIds.includes(String(p.id)));

  const handleCampaignClick = () => {
    setCurrentScreen('shop');
  };

  const handleCollectionCardClick = (category: string) => {
    setCurrentScreen('shop');
  };

  const nextTestimonial = () => {
    setActiveTestimonial(prev => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="animate-fade-in text-gray-900 bg-white" id="home-screen-container">
      
      {/* Campaign Hero banner matching Screen 1 */}
      <section className="relative w-full h-[65vh] sm:h-[80vh] flex items-center justify-center select-none overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFUd4w6Hf1bLcft2OJmMU9hgoNIFRHOlsfyn2SHWVtaQrEY0wsnEr1QKSHzC73WMGMtQZOn36O2XpOKQokTHyPAu6JIKffoLdwkCEERtViaZMQujEQ9DHmxIsNe9YdPgXfPJ5IzxO-enGNI7TbinxBd6Rm90A4Kwy2AHZ4CdJl-saeIoiccy38hGlj_bR_838MyQzLxxyfin6BCrsocm_tpCRlKZQe0CWD5DCsCEIXeS6i7MPLkG3WJb0yFkR-_ZSYc0cwwnReWyM"
          alt="LUMIÈRE Campaign Model"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[12000ms] scale-105 hover:scale-100"
        />
        
        {/* Banner call to actions */}
        <div className="relative z-20 text-center text-white px-4 max-w-3xl flex flex-col items-center">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] mb-4 text-neutral-200 animate-fade-in">
            FALL / WINTER 2024
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold mb-6 tracking-widest leading-tight uppercase">
            REDESIGNING THE MODERN SILHOUETTE
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <button 
              id="hero-shop-now-btn"
              onClick={handleCampaignClick}
              className="px-8 py-3.5 bg-white text-black text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-neutral-100 active:bg-neutral-200 transition-all shadow-xl rounded-md cursor-pointer"
            >
              SHOP NEW RELEASES
            </button>
            <button 
              id="hero-explore-story-btn"
              onClick={handleCampaignClick}
              className="px-8 py-3.5 bg-transparent border border-white/80 hover:bg-white/10 active:bg-white/20 text-white text-[10px] font-bold tracking-[0.3em] uppercase transition-all rounded-md cursor-pointer"
            >
              EXPLORE HERITAGE
            </button>
          </div>
        </div>
      </section>

      {/* Floating horizontal collections links */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: New arrivals */}
          <div 
            id="collection-card-new"
            onClick={() => handleCollectionCardClick('New')}
            className="group relative h-[320px] rounded-lg overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-500"
          >
            <div className="absolute inset-0 bg-black/20 hover:bg-black/30 transition-colors duration-500 z-10" />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTwxn5JkTkKkO--WZLLZG_hp2ZAc6bCoYumbFnf59Y472QVrfJur5ZyJ5Tp4brP3TUFoIkR7D-uha37SgIkyTY9zwdVw7D5uxpCm6eWbedvsOdqzFfFjDeLvebthv7WM40oVcaIhsBOarCEc3SV0GZnM16PyjYmVh4uhP6ELHBIk0NMpxhpjM6sPEooViHrfwZVdpILJIxh0iPWz66XMacxloMFgNkYGBVqLkzN_BxLSebIohQKXsMikQsPypSylRHO-Bse55jLfQ"
              alt="NEW ARRIVALS"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 select-none">
              <span className="text-[10px] font-bold text-gray-200 tracking-[0.34em]">LATEST</span>
              <h3 className="font-serif font-extrabold text-xl text-white tracking-[0.1em] mt-1 mb-2">NEW ARRIVALS</h3>
              <div className="w-10 h-[2px] bg-white group-hover:w-16 transition-all duration-300" />
            </div>
          </div>

          {/* Card 2: Essentials */}
          <div 
            id="collection-card-essentials"
            onClick={() => handleCollectionCardClick('Essentials')}
            className="group relative h-[320px] rounded-lg overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-500"
          >
            <div className="absolute inset-0 bg-black/20 hover:bg-black/30 transition-colors duration-500 z-10" />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwSARhnN3ZTgFbHn6p-35wr4XgaI-2MZ8Jba91jdqXSc2bH16TtDAVQbWSfs1fas9t_aWFUuLpytlBlP3k8ryQ5fdZ1FBNldydoU7dMksRsB73sTNmxlf1nXTYuZrIwYIAiCg_KWXvMe9phJ8_nliwW3ya-LpLlqxgJx88DyT6O1g1KdT9a-UYigKPPkkGvmbwF388mfjKKZxaLqkMRlFm45Qp5PVGMrml2G_TnlEUB9FsE7efmppkW-bPGQV5XrbtvYWoMCCcFhw"
              alt="ESSENTIALS"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 select-none">
              <span className="text-[10px] font-bold text-gray-200 tracking-[0.34em]">WARDROBE</span>
              <h3 className="font-serif font-extrabold text-xl text-white tracking-[0.1em] mt-1 mb-2">THE ESSENTIALS</h3>
              <div className="w-10 h-[2px] bg-white group-hover:w-16 transition-all duration-300" />
            </div>
          </div>

          {/* Card 3: Limited edition */}
          <div 
            id="collection-card-limited"
            onClick={() => handleCollectionCardClick('Limited')}
            className="group relative h-[320px] rounded-lg overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-500"
          >
            <div className="absolute inset-0 bg-black/20 hover:bg-black/30 transition-colors duration-500 z-10" />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxeJqBR1bRvBP6ljxr1xwtLbXOboFan6mpkRBu-ZCKSzZYDeHglQzlu0IFWxa71Zb3o8kkgGUuZuAD5xLqc88WWTshKzi9r0PRJVRIbQbvSx1mR1cKnU90W7e9E1CQ5PkBY5Y7pLwYulUYN1DxhfqtaGEPdTszRGObxwrZtOO-CW6F04mvrlQk_nxrFEo8-97IR4neLo8vwB1IPjbaZcqcfsKRytNu6OtmM63zki_9E4xRiZmwUkbatzNGBoVwDXKmGehimvoJl8Y"
              alt="LIMITED EDITION"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 select-none">
              <span className="text-[10px] font-bold text-gray-200 tracking-[0.34em]">HERITAGE</span>
              <h3 className="font-serif font-extrabold text-xl text-white tracking-[0.1em] mt-1 mb-2">LIMITED EDITION</h3>
              <div className="w-10 h-[2px] bg-white group-hover:w-16 transition-all duration-300" />
            </div>
          </div>

        </div>
      </section>

      {/* Featured Grid Section in Screen 1 "TRENDING NOW" */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-gray-400 mb-2">CURATED PICKS</p>
          <h2 className="font-serif font-black text-2xl sm:text-3.5xl text-gray-900 tracking-widest uppercase">
            TRENDING NOW
          </h2>
          <div className="w-12 h-[1px] bg-black mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {trendingProducts.map((p) => (
            <ProductCard 
              key={p.id} 
              product={p} 
              onQuickView={(p) => setSelectedQuickViewProduct(p)} 
            />
          ))}
        </div>
      </section>

      {/* Craftsmanship about text */}
      <section className="bg-neutral-50 py-20 px-6 sm:px-12 select-text">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-amber-800 mb-4">SARTORIAL PHENOMENON</p>
          <h3 className="font-serif text-2xl sm:text-4xl text-gray-900 font-extrabold tracking-widest mb-6 uppercase">
            ARCHITECTURAL HONESTY
          </h3>
          <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed mb-8">
            Every garment from LUMIÈRE represents a commitment to geometrical design and pristine texture. Rejecting short-lived fast fashion, we build clothing tailored with uncompromised material substance. Handcrafted seams, premium linings, and clean draping combine to form pieces that grow enriched over seasonal changes.
          </p>
          <button 
            id="about-learn-more-btn"
            onClick={() => setCurrentScreen('shop')} 
            className="text-xs font-bold tracking-widest text-black border-b-2 border-black pb-1 hover:text-amber-800 hover:border-amber-800 transition-colors cursor-pointer uppercase"
          >
            DISCOVER THE HERITAGE LINE
          </button>
        </div>
      </section>

      {/* Customer Testimonial Slider Carousel in Screen 1 */}
      <section className="py-16 sm:py-24 bg-white max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative border border-gray-100 rounded-2xl p-8 sm:p-14 shadow-lg bg-gray-50/50">
          
          {/* Testimonial Header badges */}
          <div className="flex justify-center items-center gap-1 text-amber-500 mb-6">
            {[...Array(testimonials[activeTestimonial].stars)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
            ))}
          </div>

          <blockquote className="text-center font-serif text-base sm:text-xl md:text-2xl font-light italic leading-relaxed text-gray-800 mb-8 max-w-3xl mx-auto select-text">
            {testimonials[activeTestimonial].quote}
          </blockquote>

          <div className="text-center select-none">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-black">
              {testimonials[activeTestimonial].name}
            </h4>
            <p className="text-[10px] font-sans font-medium tracking-widest text-gray-400 mt-1 uppercase">
              {testimonials[activeTestimonial].title}
            </p>
          </div>

          {/* Nav buttons */}
          <div className="absolute top-[50%] -translate-y-[50%] left-4 right-4 flex justify-between invisible sm:visible">
            <button 
              id="prev-testimonial-btn"
              onClick={prevTestimonial}
              className="p-3 bg-white rounded-full shadow hover:bg-neutral-100 transition-colors cursor-pointer visible"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="w-4 h-4 text-gray-800" />
            </button>
            <button 
              id="next-testimonial-btn"
              onClick={nextTestimonial}
              className="p-3 bg-white rounded-full shadow hover:bg-neutral-100 transition-colors cursor-pointer visible"
              aria-label="Next testimonial"
            >
              <ArrowRight className="w-4 h-4 text-gray-800" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8 select-none">
            {testimonials.map((_, i) => (
              <button
                id={`testimonial-dot-${i}`}
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${activeTestimonial === i ? 'bg-black w-4' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick View Overlay Modal */}
      {selectedQuickViewProduct && (
        <QuickView 
          product={selectedQuickViewProduct} 
          onClose={() => setSelectedQuickViewProduct(null)} 
        />
      )}

    </div>
  );
};
