import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Box, Check, Calendar, ArrowUpRight, Search, X, MapPin, Tag } from 'lucide-react';

export const OrdersScreen: React.FC = () => {
  const { orders, setOrders, formatPrice, setCurrentScreen } = useApp();
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<any>(null);

  // Search through order archives
  const [filterQuery, setFilterQuery] = useState('');

  const handleCancelOrder = (orderId: string) => {
    // Modify status of target order in state to Cancelled
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Cancelled' as const } : o));
  };

  const filteredOrders = orders.filter(o => {
    const term = filterQuery.toLowerCase().trim();
    if (!term) return true;
    return o.id.toLowerCase().includes(term) || 
           o.status.toLowerCase().includes(term) ||
           o.items.some(i => i.product.title.toLowerCase().includes(term));
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="orders-screen-container">
      
      {/* Intro Header */}
      <div className="text-center mb-10 select-none">
        <h1 className="font-serif font-black text-2.5xl sm:text-4xl text-gray-950 tracking-widest uppercase">
          RECEIPTS & ORDERS ARCHIVE
        </h1>
        <p className="text-xs text-gray-400 mt-2 tracking-widest uppercase font-light">
          HISTORICAL TRANSACTION JOURNAL AND DELIVERY TRACKING
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar account navigation panel */}
        <aside className="lg:col-span-1 select-none font-sans uppercase tracking-widest bg-white border border-gray-100 rounded-lg p-5 h-fit text-[10px] font-bold space-y-4 text-gray-500">
          <span className="text-[9px] font-black tracking-widest text-neutral-400 block pb-2 border-b border-gray-50 mb-3">ACCOUNT DIRECTORIES</span>
          
          <button onClick={() => setCurrentScreen('profile')} className="block hover:text-black py-1.5 text-left w-full cursor-pointer">BENTO DASHBOARD</button>
          <button onClick={() => setCurrentScreen('orders')} className="block text-black font-extrabold py-1.5 text-left w-full cursor-pointer">RECEIPTS JOURNAL</button>
          <button onClick={() => setCurrentScreen('wishlist')} className="block hover:text-black py-1.5 text-left w-full cursor-pointer">WISHLIST ({useApp().wishlist.length})</button>
          <button onClick={() => setCurrentScreen('cart')} className="block hover:text-black py-1.5 text-left w-full cursor-pointer">SHOPPING BAG</button>
        </aside>

        {/* Action Feed (Lg: 3/4) */}
        <section className="lg:col-span-3 space-y-6">
          
          {/* Quick search */}
          <div className="bg-white border border-gray-100 p-4 rounded-lg flex items-center gap-3 select-none">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <input 
              id="order-filter-input"
              type="text" 
              placeholder="FILTER RECEIPT ID OR PRODUCT TITLES..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className="w-full bg-transparent text-[10px] sm:text-xs font-semibold tracking-wider focus:outline-none uppercase text-gray-900 border-0 p-0"
            />
            {filterQuery && (
              <button onClick={() => setFilterQuery('')} className="p-1 hover:bg-gray-100 rounded-full cursor-pointer">
                <X className="w-3 h-3 text-gray-400" />
              </button>
            )}
          </div>

          {/* Orders History lines */}
          <div className="space-y-6">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => {
                const statusColor = 
                  order.status === 'In Transit' ? 'bg-amber-50 text-amber-800 border-amber-100' :
                  order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-800 border-emerald-100' :
                  order.status === 'Cancelled' ? 'bg-red-50 text-red-800 border-red-100' :
                  'bg-indigo-50 text-indigo-800 border-indigo-100';

                return (
                  <div 
                    id={`order-block-${order.id}`}
                    key={order.id} 
                    className="bg-white border border-gray-150 rounded-xl overflow-hidden shadow-sm uppercase tracking-wider"
                  >
                    
                    {/* Block Head bar */}
                    <div className="bg-gray-50/70 border-b border-gray-100 px-5 py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-[10px] font-bold select-none">
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 select-text">
                        <div>
                          <span className="text-gray-400 font-medium block">REGISTRY DATE</span>
                          <span className="text-black flex items-center gap-1.5 mt-1 font-medium select-text">
                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                            {order.date}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-400 font-medium block">JOURNAL RECEIPT</span>
                          <span className="text-black font-extrabold mt-1 block select-text">{order.id}</span>
                        </div>
                        <div>
                          <span className="text-gray-400 font-medium block">TOTAL TRANSACTION</span>
                          <span className="text-black font-black mt-1 block select-text">{formatPrice(order.total)}</span>
                        </div>
                      </div>

                      {/* Status indicator tag */}
                      <span className={`px-3 py-1 rounded border text-[9px] font-bold text-center ${statusColor}`}>
                        {order.status}
                      </span>
                    </div>

                    {/* Block Body content list */}
                    <div className="p-5 divide-y divide-gray-100">
                      {order.items.map((item, keyIdx) => (
                        <div key={keyIdx} className="flex flex-col sm:flex-row gap-5 items-start sm:items-center py-4 first:pt-0 last:pb-0 select-text">
                          
                          {/* Image indicator */}
                          <div className="w-16 h-20 bg-neutral-50 rounded overflow-hidden shadow-sm shrink-0 select-none">
                            <img 
                              src={item.product.image} 
                              alt={item.product.title} 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover" 
                            />
                          </div>

                          {/* Data details block */}
                          <div className="flex-grow select-text">
                            <h4 className="font-serif font-extrabold text-xs text-black">{item.product.title}</h4>
                            <p className="text-[8.5px] font-bold text-gray-400 mt-1">
                              SIZE: {item.size || 'M'} / COLOR: {item.color || 'Onyx Black'} / QUANTITY: {item.quantity}
                            </p>
                          </div>

                          <div className="text-right sm:text-right shrink-0 select-text">
                            <span className="text-xs font-black text-black">{formatPrice(item.product.price * item.quantity)}</span>
                          </div>

                        </div>
                      ))}
                    </div>

                    {/* Block Control footer actions */}
                    <div className="border-t border-gray-100 bg-white/50 px-5 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 select-none">
                      <div className="text-[10px] text-gray-400 font-bold select-text">
                        {order.trackingNumber && (
                          <span>REGISTER KEY: <strong className="text-gray-500 font-bold font-mono">{order.trackingNumber}</strong></span>
                        )}
                      </div>

                      <div className="flex gap-3">
                        {/* Cancel order action */}
                        {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
                          <button
                            id={`cancel-order-btn-${order.id}`}
                            onClick={() => handleCancelOrder(order.id)}
                            className="px-3.5 py-2.5 border border-red-200 hover:border-red-400 hover:bg-red-50 text-red-800 text-[9px] font-bold rounded uppercase transition-colors cursor-pointer"
                          >
                            CANCEL RESERVATION
                          </button>
                        )}

                        {order.trackingNumber && (
                          <button
                            id={`track-order-btn-${order.id}`}
                            onClick={() => setActiveTrackingOrder(order)}
                            className="flex items-center gap-1.5 px-4 py-2.5 bg-black hover:bg-neutral-800 text-white text-[9px] font-bold rounded uppercase transition-all cursor-pointer"
                          >
                            TRACK COURIER
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                );
              })
            ) : (
              <div className="text-center py-20 bg-white border border-gray-100 rounded-lg shadow-sm">
                <p className="font-serif text-base text-gray-400 italic">No historical orders match the queried term.</p>
              </div>
            )}
          </div>

        </section>

      </div>

      {/* Track Overlay Modal inside Orders Page */}
      {activeTrackingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60" onClick={() => setActiveTrackingOrder(null)}></div>
          
          <div className="bg-white rounded-lg p-6 sm:p-8 max-w-sm w-full relative z-10 animate-fade-in select-text uppercase tracking-widest">
            <button 
              onClick={() => setActiveTrackingOrder(null)} 
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-150 cursor-pointer"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
            
            <h3 className="font-serif font-black text-xs sm:text-sm text-black border-b border-gray-100 pb-3 mb-4">DELIVERY COORDINATES</h3>
            
            <div className="space-y-4 font-sans text-[11px] normal-case text-gray-600 leading-relaxed block">
              <p><strong>Tracking Registry Code:</strong> <span className="font-mono text-xs block mt-0.5 text-black font-extrabold">{activeTrackingOrder.trackingNumber}</span></p>
              <p><strong>Delivery Coordinates Status:</strong> <span className="text-amber-700 font-bold block mt-0.5">Departed Brussels Hub. In Route.</span></p>
              <p><strong>Courier Operator:</strong> <span className="block mt-0.5 text-black">DHL Express, Premium Signature required.</span></p>
              <p><strong>Registered Address:</strong> <span className="block mt-0.5 text-black uppercase font-medium select-text">7A Heritage Heights, Colaba, Corporate Boulevard, Mumbai.</span></p>
            </div>

            <button
              id="orders-tracking-close-btn"
              onClick={() => setActiveTrackingOrder(null)}
              className="w-full mt-6 py-3 bg-neutral-900 hover:bg-black text-white text-[10px] font-bold tracking-widest uppercase transition-colors text-center rounded cursor-pointer"
            >
              CLOSE MAP RECORD
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
