import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Shield, CreditCard, Box, MapPin, Eye, BellRing, SquarePen, LogOut, Check } from 'lucide-react';

export const ProfileScreen: React.FC = () => {
  const { currentUser, orders, setCurrentScreen } = useApp();
  const [activeTrackingPopup, setActiveTrackingPopup] = useState(false);

  // Focus on the first active order as shipment focus
  const activeOrder = orders.find(o => o.status === 'In Transit') || orders[0];

  const handleSignOut = () => {
    // Navigate back to home or a logged out status
    setCurrentScreen('home');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="profile-container">
      
      {/* Profile summary header */}
      <div className="bg-white border border-gray-100 rounded-xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6 mb-10 select-text uppercase tracking-widest">
        
        <div className="flex flex-col sm:flex-row items-center gap-5">
          {/* Avatar frame */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-black/10 shadow bg-neutral-100 select-none shrink-0">
            <img 
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'} 
              alt={currentUser?.name} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
            />
          </div>

          <div className="text-center sm:text-left">
            <span className="text-[9px] font-black text-amber-700 bg-amber-50 px-3 py-1 rounded tracking-[0.25em]">{currentUser?.rating || 'GOLD MEMBER'}</span>
            <h1 className="font-serif font-black text-xl sm:text-2.5xl text-gray-950 tracking-wider mt-2.5 mb-1">
              {currentUser?.name || 'Julian Vance'}
            </h1>
            <p className="text-[10px] text-gray-400 font-sans tracking-wide lowercase pt-0.5 select-text">
              {currentUser?.email || 'j.vance@lumiere.com'}
            </p>
          </div>
        </div>

        {/* Rapid Actions */}
        <div className="flex gap-2.5 shrink-0 select-none">
          <button 
            id="profile-signout-btn"
            onClick={handleSignOut}
            className="flex items-center gap-2 px-5 py-3 border border-gray-200 hover:border-black hover:bg-neutral-50 rounded text-[10px] font-bold text-gray-700 transition"
          >
            <LogOut className="w-3.5 h-3.5" /> SIGN OUT
          </button>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Shipment Tracker Widget (Lg: 8/12) */}
        <div className="lg:col-span-8 space-y-8 uppercase tracking-widest">
          
          {/* Active Order Progress step indicator */}
          {activeOrder && (
            <div className="bg-white border border-gray-150 p-6 rounded-xl shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-baseline pb-4 border-b border-gray-100 mb-6 select-text">
                <div>
                  <span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded uppercase">SHIPMENT IN TRANSIT</span>
                  <h3 className="font-serif font-bold text-xs sm:text-sm text-black mt-2">ORDER RECEIPT #{activeOrder.id}</h3>
                </div>
                <span className="text-[9px] font-bold text-gray-400 mt-2 sm:mt-0 select-none">Est. Arrival: {activeOrder.estimatedDelivery || 'Friday, Oct 24'}</span>
              </div>

              {/* Progress bar graphics */}
              <div className="py-6 select-none font-sans">
                <div className="relative flex justify-between">
                  {/* Background bar */}
                  <div className="absolute top-[11px] left-0 right-0 h-1 bg-gray-200 -z-0"></div>
                  
                  {/* Active highlight fill */}
                  <div className="absolute top-[11px] left-0 h-1 bg-black -z-0" style={{ width: '66%' }}></div>

                  {/* Node 1: Placed */}
                  <div className="z-10 flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-black border-4 border-white flex items-center justify-center text-white scale-105 shadow">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                    <span className="text-[9px] font-bold tracking-widest mt-2 uppercase text-black">Placed</span>
                  </div>

                  {/* Node 2: Tailored */}
                  <div className="z-10 flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-black border-4 border-white flex items-center justify-center text-white scale-105 shadow">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                    <span className="text-[9px] font-bold tracking-widest mt-2 uppercase text-black">Tailored</span>
                  </div>

                  {/* Node 3: Dispatched */}
                  <div className="z-10 flex flex-col items-center">
                    <div className="w-s-icon w-6 h-6 rounded-full bg-black border-4 border-white flex items-center justify-center text-white scale-105 shadow-md">
                      <Box className="w-2.5 h-2.5 text-neutral-200" />
                    </div>
                    <span className="text-[9px] font-bold tracking-widest mt-2 uppercase text-black">Dispatched</span>
                  </div>

                  {/* Node 4: Delivered */}
                  <div className="z-10 flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center text-gray-300 shadow-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                    </div>
                    <span className="text-[9px] font-bold tracking-widest mt-2 uppercase text-gray-400">Delivered</span>
                  </div>

                </div>
              </div>

              {/* Action */}
              <div className="flex justify-end pt-4 border-t border-gray-50 select-none">
                <button
                  id="profile-track-btn"
                  onClick={() => setActiveTrackingPopup(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 bg-neutral-900 hover:bg-black text-white text-[9px] font-bold tracking-widest rounded uppercase cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> TRACK SHIPMENT LEDGER
                </button>
              </div>
            </div>
          )}

          {/* Bento Grid blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 select-none font-sans normal-case">
            
            {/* Bento Block 1: Orders LEDGER */}
            <div 
              id="bento-orders-btn"
              onClick={() => setCurrentScreen('orders')}
              className="bg-white border border-gray-100 hover:border-black p-5 rounded-lg shadow-sm cursor-pointer transition"
            >
              <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-800 mb-4 border border-gray-100">
                <Box className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-black text-xs sm:text-sm tracking-wider uppercase text-black mb-1">Receipts & Orders Archive</h4>
              <p className="text-xs text-gray-500 font-light">View list of cancellations, delivery tracking ledger, and historical sales.</p>
              <span className="text-[10px] font-black text-amber-700 tracking-wider inline-block mt-3 uppercase">OPEN ARCHIVES →</span>
            </div>

            {/* Bento Block 2: Addresses logs */}
            <div className="bg-white border border-gray-100 hover:border-black p-5 rounded-lg shadow-sm cursor-default transition">
              <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-800 mb-4 border border-gray-100">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-black text-xs sm:text-sm tracking-wider uppercase text-black mb-1">Heritage Delivery Coordinates</h4>
              <p className="text-xs text-gray-500 font-light select-text">Julian Vance: 7A Heritage Heights, Colaba, Corporate Boulevard, Mumbai, 400001.</p>
              <span className="text-[10px] font-black text-gray-400 tracking-wider inline-block mt-3 uppercase">MANAGE COORDINATES</span>
            </div>

            {/* Bento Block 3: Payments vault */}
            <div className="bg-white border border-gray-100 hover:border-black p-5 rounded-lg shadow-sm cursor-default transition">
              <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-800 mb-4 border border-gray-100">
                <CreditCard className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-black text-xs sm:text-sm tracking-wider uppercase text-black mb-1">Encrypted Payment Cards</h4>
              <p className="text-xs text-gray-500 font-light">Secure tokenized MasterCard endings in 9821. Double layered vault codes active.</p>
              <span className="text-[10px] font-black text-gray-400 tracking-wider inline-block mt-3 uppercase">MANAGE CARDS</span>
            </div>

            {/* Bento Block 4: Privacy Settings */}
            <div className="bg-white border border-gray-100 hover:border-black p-5 rounded-lg shadow-sm cursor-default transition">
              <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-800 mb-4 border border-gray-100">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-black text-xs sm:text-sm tracking-wider uppercase text-black mb-1">Security Protocols & Keys</h4>
              <p className="text-xs text-gray-500 font-light font-sans">Two Factor Handshake Authentication enabled on terminal cell contact digits.</p>
              <span className="text-[10px] font-black text-gray-400 tracking-wider inline-block mt-3 uppercase">MANAGE PRIVACY</span>
            </div>

          </div>

        </div>

        {/* Right Column: Preferences Sidebar lists (Lg: 4/12) */}
        <aside className="lg:col-span-4 space-y-6 select-none uppercase tracking-widest font-sans">
          
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <h3 className="font-serif font-black text-xs sm:text-sm tracking-wider text-black border-b border-gray-100 pb-3 mb-4">
              NOTIFICATIONS & STATUS
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-1">
                <div className="flex items-center gap-2.5">
                  <BellRing className="w-4 h-4 text-gray-400" />
                  <span className="text-[10px] font-bold text-gray-700">CARRIER STATUS ALERTS</span>
                </div>
                <div className="w-8 h-4 bg-black rounded-full p-0.5 flex items-center justify-end cursor-pointer">
                  <div className="w-3 h-3 bg-white rounded-full shadow-sm" />
                </div>
              </div>

              <div className="flex justify-between items-center py-1">
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-[10px] font-bold text-gray-700">EXCLUSIVE PRIVATE CONSULTATIONS</span>
                </div>
                <div className="w-8 h-4 bg-gray-200 rounded-full p-0.5 flex items-center justify-start cursor-pointer">
                  <div className="w-3 h-3 bg-white rounded-full shadow-sm" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-50 rounded-xl p-5 border border-gray-150">
            <h4 className="font-serif font-bold text-[10px] tracking-widest text-amber-800 mb-2">GOLD ACCREDITATION</h4>
            <p className="normal-case text-xs text-gray-500 leading-relaxed font-light">
              Gold membership grants Julian Vance complementary priority courier dispatch on all outerwear tailoring, along with lifetime access to custom tailored requests inside selected Paris, Milan and Mumbai boutique salons.
            </p>
          </div>

        </aside>

      </div>

      {/* Tracking Details popup overlay */}
      {activeTrackingPopup && activeOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60" onClick={() => setActiveTrackingPopup(false)}></div>
          
          <div className="bg-white rounded-lg p-6 sm:p-8 max-w-sm w-full relative z-10 animate-fade-in select-text">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-4 uppercase tracking-widest">
              <h3 className="font-serif font-black text-xs sm:text-sm text-black">DELIVERY COORDINATES</h3>
            </div>
            
            <div className="space-y-4 font-sans text-xs normal-case text-gray-600">
              <p><strong>Tracking Registry Number:</strong> <span className="font-mono text-[11px] block mt-0.5 text-black font-extrabold">{activeOrder.trackingNumber || 'LM-TRACK-INF-89234'}</span></p>
              <p><strong>Current Coordinates Status:</strong> <span className="text-amber-700 font-bold block mt-0.5">Departed Brussels Transit Hub. In Air Transit to Mumbai Customs.</span></p>
              <p><strong>Courier Operator:</strong> <span className="block mt-0.5 text-black">DHL Express, Signature Required Upon Delivery.</span></p>
            </div>

            <button
              id="close-tracking-popup-btn"
              onClick={() => setActiveTrackingPopup(false)}
              className="w-full mt-6 py-3 bg-neutral-900 hover:bg-black text-white text-[10px] font-bold tracking-widest uppercase transition-colors text-center rounded cursor-pointer"
            >
              CLOSE MAP HANDSHAKE
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
