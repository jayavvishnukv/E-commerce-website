import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkline } from '../components/Sparkline';
import { Shield, Sparkles, TrendingUp, Edit, Check, Settings, ShieldAlert, Store, Plus, Minus } from 'lucide-react';

export const AdminScreen: React.FC = () => {
  const { products, setProducts, orders, formatPrice } = useApp();
  
  const [activeAdjustProduct, setActiveAdjustProduct] = useState<string | null>(null);
  const [editedStockVal, setEditedStockVal] = useState<number>(0);
  const [alertSuccess, setAlertSuccess] = useState(false);

  // Sparkline data vectors specified for KPI performance blocks
  const weeklyRevenueData = [4500, 5200, 6100, 5800, 7200, 8400, 9600];
  const weeklyConversionData = [2.4, 2.6, 2.8, 2.5, 3.1, 3.4, 3.8];
  const weeklyTrafficData = [12000, 12500, 14200, 13900, 15500, 16800, 18500];

  const handleOpenAdjustStock = (productId: string | number, currentStock: number = 0) => {
    setActiveAdjustProduct(String(productId));
    setEditedStockVal(currentStock);
  };

  const handleSaveStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAdjustProduct) return;

    setProducts(prev => prev.map(p => 
      p.id === activeAdjustProduct 
        ? { ...p, stock: editedStockVal } 
        : p
    ));

    setAlertSuccess(true);
    setActiveAdjustProduct(null);

    setTimeout(() => {
      setAlertSuccess(false);
    }, 4500);
  };

  const totalCalculatedStock = products.reduce((acc, curr) => acc + (curr.stock || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="admin-panel-container">
      
      {/* Upper Status Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-center pb-6 border-b border-gray-150 mb-10 select-none uppercase tracking-wider">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-800 animate-pulse" />
          <h1 className="font-serif font-black text-xs sm:text-sm text-black">
            LUMIÈRE ATELIER ADMIN CONTROL
          </h1>
        </div>
        <span className="text-[9px] font-black text-amber-800 bg-amber-50 px-3 py-1 rounded tracking-[0.2em] mt-3 sm:mt-0">
          OPERATIONAL SECURITY CONTROL ONLINE
        </span>
      </div>

      {/* Success alert */}
      {alertSuccess && (
        <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold p-4 mb-8 rounded uppercase tracking-wider select-none animate-fade-in">
          ✓ Warehouse inventory quantities updated successfully. Global caches modified.
        </div>
      )}

      {/* Row 1: KPI Widgets with live interactive Sparkline lines */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 select-text uppercase tracking-wider select-none">
        
        {/* KPI 1: Gross Sales */}
        <div className="bg-white border border-gray-100 p-5 rounded-lg shadow-sm flex justify-between items-center">
          <div>
            <span className="text-[8px] font-bold text-gray-400 block">WEEKLY REGISTER REVENUE</span>
            <span className="text-xl sm:text-2xl font-black text-black mt-1 block font-sans">$94,625</span>
            <span className="text-[9px] text-emerald-600 font-bold block mt-1.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +14.2% PROGRESS
            </span>
          </div>
          <div className="shrink-0">
            <Sparkline data={weeklyRevenueData} color="#10B981" />
          </div>
        </div>

        {/* KPI 2: Conversion efficiency */}
        <div className="bg-white border border-gray-100 p-5 rounded-lg shadow-sm flex justify-between items-center">
          <div>
            <span className="text-[8px] font-bold text-gray-400 block">PORTAL CONVERSIONS</span>
            <span className="text-xl sm:text-2xl font-black text-black mt-1 block font-sans">3.82%</span>
            <span className="text-[9px] text-emerald-600 font-bold block mt-1.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +1.2% RATIO
            </span>
          </div>
          <div className="shrink-0">
            <Sparkline data={weeklyConversionData} color="#4F46E5" />
          </div>
        </div>

        {/* KPI 3: Total Audience traffic */}
        <div className="bg-white border border-gray-100 p-5 rounded-lg shadow-sm flex justify-between items-center">
          <div>
            <span className="text-[8px] font-bold text-gray-400 block">BOUTIQUE IMPRESSIONS</span>
            <span className="text-xl sm:text-2xl font-black text-black mt-1 block font-sans">18,500</span>
            <span className="text-[9px] text-emerald-600 font-bold block mt-1.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +8.5% IMPRESSIONS
            </span>
          </div>
          <div className="shrink-0">
            <Sparkline data={weeklyTrafficData} color="#000000" />
          </div>
        </div>

      </section>

      {/* Row 2: Live Inventory Stock trackers */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 uppercase tracking-widest">
        
        {/* Column 1 & 2: Main inventory Adjuster table */}
        <div className="lg:col-span-2 bg-white border border-gray-100 p-5 sm:p-6 rounded-lg shadow-sm">
          <div className="flex justify-between items-baseline pb-4 border-b border-gray-100 mb-6 select-none">
            <h3 className="font-serif font-black text-xs sm:text-sm text-black flex items-center gap-2">
              <Store className="w-4 h-4 text-gray-500" /> WAREHOUSE STOCK LEDGER
            </h3>
            <span className="text-[10px] text-gray-400 font-bold select-text">TOTAL ITEMS: {totalCalculatedStock} UNITS</span>
          </div>

          <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto pr-2 select-text font-serif">
            {products.map((p) => {
              const stock = p.stock !== undefined ? p.stock : 0;
              const hasAlert = stock <= 5;
              const outOfStockFlag = stock <= 0;

              return (
                <div 
                  id={`admin-stock-${p.id}`}
                  key={p.id} 
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 first:pt-0 last:pb-0 gap-4"
                >
                  <div className="flex gap-4 items-center flex-grow select-text">
                    <img 
                      src={p.image} 
                      alt={p.title} 
                      referrerPolicy="no-referrer"
                      className="w-10 h-12 object-cover rounded bg-neutral-50 shrink-0 select-none" 
                    />
                    <div className="select-text">
                      <h4 className="font-serif font-extrabold text-[11px] sm:text-xs text-black line-clamp-1">{p.title}</h4>
                      <p className="text-[8.5px] font-sans font-medium text-gray-400 mt-1 uppercase">CATEGORY: {p.category} / PRICE: {formatPrice(p.price)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 select-none shrink-0 w-full sm:w-auto justify-between sm:justify-end">
                    {/* Stock status indicator */}
                    <div className="text-right">
                      <span className={`text-[9px] font-black px-2.5 py-1 rounded border inline-block ${
                        outOfStockFlag ? 'bg-red-50 text-red-700 border-red-100' :
                        hasAlert ? 'bg-amber-50 text-amber-700 border-amber-150' :
                        'bg-emerald-50 text-emerald-700 border-emerald-100'
                      }`}>
                        {outOfStockFlag ? 'SOLD OUT' : `${stock} UNITS IN CACHE`}
                      </span>
                    </div>

                    {/* Adjust triggers */}
                    <button
                      id={`adj-stock-btn-${p.id}`}
                      onClick={() => handleOpenAdjustStock(p.id, stock)}
                      className="flex items-center gap-2 px-3 py-2 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 hover:border-black rounded text-[9px] font-bold text-gray-700 transition cursor-pointer font-sans"
                    >
                      <Edit className="w-3.5 h-3.5 text-gray-500" />
                      MANAGE
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Column 3: Custom adjusters form overlay / recent logs */}
        <div className="lg:col-span-1 space-y-6 select-none">
          
          {/* Active adjuster console box */}
          {activeAdjustProduct ? (
            <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-5 animate-fade-in uppercase">
              <span className="text-[8.5px] font-black text-amber-800 bg-amber-50 px-2.5 py-1 rounded block w-fit mb-4">INVENTORY MODIFIER</span>
              
              <h4 className="font-serif font-black text-[11px] text-gray-950 mb-3 select-text leading-relaxed">
                QTY MODIFIER CODING: {products.find(p => p.id === activeAdjustProduct)?.title}
              </h4>

              <form onSubmit={handleSaveStock} className="space-y-5">
                
                {/* Visual click counter and slider combo */}
                <div className="space-y-3 p-3 bg-white border border-gray-200 rounded">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-gray-400">STOCK VALUE</span>
                    <span className="text-sm font-extrabold text-black font-sans">{editedStockVal} UNITS</span>
                  </div>

                  <input 
                    id="admin-stock-adjust-range"
                    type="range" 
                    min="0" 
                    max="100" 
                    value={editedStockVal}
                    onChange={(e) => setEditedStockVal(Number(e.target.value))}
                    className="w-full accent-black cursor-ew-resize h-1.5 bg-neutral-100 rounded-lg appearance-none"
                  />

                  {/* Manual click fine adjusters */}
                  <div className="flex gap-2 justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => setEditedStockVal(prev => Math.max(0, prev - 5))}
                      className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 rounded text-[9px] font-extrabold cursor-pointer"
                    >
                      -5
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditedStockVal(prev => Math.max(0, prev - 1))}
                      className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 rounded text-[9px] font-extrabold cursor-pointer"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditedStockVal(prev => prev + 1)}
                      className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 rounded text-[9px] font-extrabold cursor-pointer"
                    >
                      +1
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditedStockVal(prev => prev + 5)}
                      className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 rounded text-[9px] font-extrabold cursor-pointer"
                    >
                      +5
                    </button>
                  </div>
                </div>

                {/* Confirm/Discard */}
                <div className="flex gap-2.5">
                  <button
                    id="stock-cancel-btn"
                    type="button"
                    onClick={() => setActiveAdjustProduct(null)}
                    className="flex-1 py-3 border border-gray-200 bg-white hover:bg-neutral-50 text-gray-700 font-bold rounded text-[9px] cursor-pointer"
                  >
                    DISCARD
                  </button>
                  <button
                    id="stock-commit-btn"
                    type="submit"
                    className="flex-1 py-3 bg-black text-white font-bold rounded text-[9px] cursor-pointer"
                  >
                    COMMIT CACHE
                  </button>
                </div>

              </form>
            </div>
          ) : (
            <div className="bg-white border border-gray-100 rounded-lg p-5 shadow-sm text-center py-12 flex flex-col items-center">
              <ShieldAlert className="w-8 h-8 text-amber-600 mb-3" />
              <h4 className="font-serif font-black text-xs text-black mb-1.5">No product selected</h4>
              <p className="text-xs text-gray-400 normal-case leading-relaxed font-light">
                Click the <strong>Manage</strong> trigger button on any warehouse product line in the ledger to adjust global stock parameters.
              </p>
            </div>
          )}

          {/* Recent Orders logs */}
          <div className="bg-white border border-gray-100 rounded-lg p-5 shadow-sm select-text">
            <h4 className="font-serif font-black text-xs text-black border-b border-gray-50 pb-3 mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4 text-gray-400" /> ATELIER ORDERS FEED
            </h4>

            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2 text-[9px] font-bold text-gray-650">
              {orders.slice(0, 3).map((ord) => (
                <div key={ord.id} className="border-b border-gray-50 pb-2.5 last:border-0 last:pb-0 flex justify-between select-text pl-1.5 border-l-2 border-indigo-500">
                  <div className="select-text">
                    <span className="text-gray-400 font-medium block">RECEIPT: {ord.id}</span>
                    <span className="text-black font-extrabold mt-0.5 block">{formatPrice(ord.total)}</span>
                  </div>
                  <span className="text-gray-400 font-medium block text-right mt-1.5 font-sans lowercase select-text">{ord.date}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </section>

    </div>
  );
};
