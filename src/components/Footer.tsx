import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentScreen } = useApp();
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="bg-black text-white pt-16 pb-12 mt-16 tracking-wider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Mentions block */}
        <div className="border-b border-gray-800 pb-12 mb-12">
          <p className="text-center text-[10px] uppercase font-semibold tracking-[0.3em] text-gray-500 mb-6">
            AS SEEN IN LEADING PUBLICATIONS
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 text-sm text-gray-400 font-serif tracking-widest italic opacity-75">
            <span className="hover:text-white transition-all cursor-default">VOGUE</span>
            <span className="hover:text-white transition-all cursor-default">HARPER'S BAZAAR</span>
            <span className="hover:text-white transition-all cursor-default">WWD</span>
            <span className="hover:text-white transition-all cursor-default">ELLE</span>
            <span className="hover:text-white transition-all cursor-default font-sans not-italic font-bold tracking-[0.2em] uppercase text-xs">GQ</span>
            <span className="hover:text-white transition-all cursor-default font-sans not-italic font-black text-sm tracking-tight lowercase">i-D</span>
          </div>
        </div>

        {/* Multi-column index layouts */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 border-b border-gray-800 pb-12 mb-12">
          
          {/* Logo Brand story */}
          <div className="md:col-span-1">
            <h3 className="font-serif text-lg font-bold tracking-[0.2em] uppercase mb-4">LUMIÈRE</h3>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Artisanally structured tailoring built with pristine materials. Design elements committed to subtle elegance, effortless silhouettes and premium durability for the contemporary wardrobe.
            </p>
          </div>

          {/* Nav list */}
          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-[0.25em] text-gray-400 mb-4">COLLECTIONS</h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-light">
              <li>
                <button onClick={() => setCurrentScreen('shop')} className="hover:text-white transition-all cursor-pointer">
                  Shop All Collections
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentScreen('home')} className="hover:text-white transition-all cursor-pointer">
                  Fall / Winter 2024 Campaign
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentScreen('shop')} className="hover:text-white transition-all cursor-pointer">
                  Essentials Tailoring
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentScreen('shop')} className="hover:text-white transition-all cursor-pointer">
                  Limited Edition Craft
                </button>
              </li>
            </ul>
          </div>

          {/* Luxury customer experience */}
          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-[0.25em] text-gray-400 mb-4">BOUTIQUE ASSISTANCE</h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-light font-sans">
              <li>
                <a href="#help" className="hover:text-white transition-all">
                  Private Consultation
                </a>
              </li>
              <li>
                <a href="#shipping" className="hover:text-white transition-all">
                  Exchanges & Shipping Ledger
                </a>
              </li>
              <li>
                <a href="#heritage" className="hover:text-white transition-all">
                  Sartorial Garment Care
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-white transition-all">
                  Heritage Statement
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-[0.25em] text-gray-400 mb-4">NEWSLETTER REGISTRATION</h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              Enter email address to receive priority previews of seasonal collections and architectural design releases.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input 
                id="footer-email-input"
                type="email" 
                placeholder="YOUR EMAIL" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-gray-700 focus:border-white py-2 text-xs font-medium tracking-widest focus:outline-none uppercase pr-8"
              />
              <button 
                id="footer-email-submit-btn"
                type="submit" 
                className="absolute right-0 top-1.5 hover:text-gray-400 transition-colors"
              >
                {subscribed ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Mail className="w-4 h-4" />
                )}
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] text-emerald-400 mt-2 tracking-wider animate-fade-in">
                MEMBER REGISTRATION COMPLETED. WELCOME TO THE CHRONOLOGY.
              </p>
            )}
          </div>

        </div>

        {/* Legal copy and attribution */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-gray-500 text-[10px] tracking-widest uppercase">
          <p>© 2026 LUMIÈRE BOUTIQUE INC. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0 font-light">
            <a href="#privacy" className="hover:text-gray-300">PRIVACY CHARTER</a>
            <a href="#terms" className="hover:text-gray-300">TERMS & REGULATION</a>
            <a href="#sitemap" className="hover:text-gray-300">REGISTRY CODE</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
