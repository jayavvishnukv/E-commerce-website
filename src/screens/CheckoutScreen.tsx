import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CreditCard, Check, AlertCircle, ArrowLeft } from 'lucide-react';

export const CheckoutScreen: React.FC = () => {
  const { cart, clearCart, formatPrice, addOrder, setCurrentScreen } = useApp();

  // Wizard active page: 'address' | 'shipping' | 'payment'
  const [step, setStep] = useState<'address' | 'shipping' | 'payment'>('address');

  // Address variables
  const [firstName, setFirstName] = useState('Julian');
  const [lastName, setLastName] = useState('Vance');
  const [email, setEmail] = useState('j.vance@lumiere.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [addressLine, setAddressLine] = useState('7A, Heritage Heights');
  const [city, setCity] = useState('Mumbai');
  const [postal, setPostal] = useState('400001');
  const [state, setState] = useState('Maharashtra');

  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');

  // Payment State
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentId, setPaymentId] = useState('');

  // Fallback items for when cart is empty
  const defaultCheckoutItems = [
    {
      title: "L'HIVER OVERCOAT",
      priceINR: 89500,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDB9PpVPXZMiRDnEvVusvyyN-TwTa1-vOXHG-468dIWe_l4-0tgMuiOMP09AODTfX6_8mqWWydFpAt9wXYEgViAovLkS-YglncUIdnBCmzTIWFM6dcXJk9BhP4XBH5yQ-utvTJAaMT8kwRVqfEzxmKwd5DbLIfk3EFJGpflRtO4E3F-UlqGhPdgj4TT18y1pMbl9wiFhqJUB1PFhBwhHWUI71NPJC8srR7DjMFqts4hgHjR3snkE_SXZRisB5-EFPSK89ogdrdbRG8",
      size: "M",
      color: "Charcoal Obsidian"
    },
    {
      title: "SOIE BLANCHE SHIRT",
      priceINR: 58900,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCO5xa10zglr-Ua6ZRVnXKC2Y74OVLoN4f_jMPg2U9OMk9Dgi4-Iu1kIs9Rb9BRIKYmkcecKhcByk1UZhBrCVmMEkMImQnC3i24tmy6IYWPcW9ScO4e78ESYYF1e5Gi6OZDlughtPu52J5JoA0WB_uwX9MuPRwnrAhjPZsR72op9ZMseyuRFsnHmLH1kzSAScIeKQFGYoUbuK1mNqdw510KgRO5olmpdJsUF2j5smMC6qD8QRNXAMcR-OOytKBOKzN4O7a-Pxq2am4",
      size: "S",
      color: "Bright Alabaster"
    }
  ];

  const useSpecifiedHardDemo = cart.length === 0;

  const totalOriginalINR = defaultCheckoutItems.reduce((acc, curr) => acc + curr.priceINR, 0);
  const shippingChargeINR = shippingMethod === 'express' ? 1500 : 0;
  const grandTotalINR = totalOriginalINR + shippingChargeINR;

  const regularSubtotal = cart.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
  const regularShipping = shippingMethod === 'express' ? 30.00 : 0;
  const regularGrandTotal = regularSubtotal + regularShipping;

  const handleNextStep = () => {
    if (step === 'address') setStep('shipping');
    else if (step === 'shipping') setStep('payment');
  };

  const handlePrevStep = () => {
    if (step === 'shipping') setStep('address');
    else if (step === 'payment') setStep('shipping');
  };

  const executePaymentSimulation = () => {
    // Total amount in INR (Razorpay always needs INR paise)
    const totalAmount = useSpecifiedHardDemo ? grandTotalINR : Math.round(regularGrandTotal * 82.5);

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: Math.round(totalAmount * 100), // convert to paise
      currency: "INR",
      name: "LUMIÈRE BOUTIQUE",
      description: "Premium Minimalist Luxury Fashion",
      handler: function (response: any) {
        // Razorpay calls this on success — response.razorpay_payment_id is the real payment ID
        setPaymentId(response.razorpay_payment_id ?? `SIM-${Math.floor(100000 + Math.random() * 900000)}`);
        setIsSuccess(true);

        const newItems = useSpecifiedHardDemo
          ? defaultCheckoutItems.map(item => ({
              product: {
                id: item.title.toLowerCase().replace(/ /g, '-'),
                title: item.title,
                price: item.priceINR / 82.5,
                category: "Premium Collections",
                image: item.image
              },
              quantity: 1,
              color: item.color,
              size: item.size
            }))
          : cart.map(item => ({
              product: item.product,
              quantity: item.quantity,
              color: item.selectedColor,
              size: item.selectedSize
            }));

        addOrder({
          id: `LM-9${Math.floor(1000 + Math.random() * 9000)}`,
          date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          status: 'Processing' as const,
          items: newItems,
          total: totalAmount / 82.5,
          trackingNumber: response.razorpay_payment_id ?? `LM-TRACK-${Math.floor(10000 + Math.random() * 90000)}`,
          estimatedDelivery: shippingMethod === 'express' ? 'Direct within 48 Hours' : '3-5 Operational Days'
        });

        clearCart();
      },
      prefill: {
        name: `${firstName} ${lastName}`,
        email: email,
        contact: phone
      },
      notes: {
        address: `${addressLine}, ${city}, ${state} - ${postal}`
      },
      theme: {
        color: "#000000"
      },
      modal: {
        ondismiss: function () {
          // User closed Razorpay popup without paying — do nothing
          console.log('Razorpay modal closed by user');
        }
      }
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  const handleSuccessFinished = () => {
    setCurrentScreen('orders');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="checkout-container">

      {/* Upper Status Line */}
      <div className="flex flex-col sm:flex-row justify-between items-center pb-6 border-b border-gray-150 mb-10 select-none uppercase tracking-wider">
        <button
          id="checkout-cancel-btn"
          onClick={() => setCurrentScreen('cart')}
          className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 hover:text-black cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> REVIEW SHOPPING BAG
        </button>

        {/* Wizard Steps indicator */}
        <div className="flex items-center gap-3.5 mt-4 sm:mt-0 text-[10px] font-extrabold">
          <span className={`px-2 py-0.5 border ${step === 'address' ? 'border-black text-black bg-neutral-100' : 'border-gray-200 text-gray-400'}`}>01 ADDRESS</span>
          <span className="text-gray-300">/</span>
          <span className={`px-2 py-0.5 border ${step === 'shipping' ? 'border-black text-black bg-neutral-100' : 'border-gray-200 text-gray-400'}`}>02 SHIPPING</span>
          <span className="text-gray-300">/</span>
          <span className={`px-2 py-0.5 border ${step === 'payment' ? 'border-black text-black bg-neutral-100' : 'border-gray-200 text-gray-400'}`}>03 PAYMENT</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

        {/* Column 1: Forms (Lg: 7/12) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-lg border border-gray-100 shadow-sm uppercase tracking-wider">

          {step === 'address' && (
            <div className="space-y-6">
              <h2 className="font-serif font-black text-base text-gray-950 border-b border-gray-100 pb-3">
                CUSTOMER CONTACT & DELIVERY REGISTRY
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                  <label className="text-[8px] font-bold text-gray-400">FIRST GIVEN NAME</label>
                  <input
                    id="chk-firstname"
                    type="text"
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    className="bg-transparent text-xs font-semibold tracking-wider p-0.5 focus:outline-none uppercase"
                  />
                </div>
                <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                  <label className="text-[8px] font-bold text-gray-400">FAMILY SURNAME</label>
                  <input
                    id="chk-lastname"
                    type="text"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                    className="bg-transparent text-xs font-semibold tracking-wider p-0.5 focus:outline-none uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                  <label className="text-[8px] font-bold text-gray-400">EMAIL REGISTER ADDRESS</label>
                  <input
                    id="chk-email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="bg-transparent text-xs font-semibold tracking-wider p-0.5 focus:outline-none uppercase"
                  />
                </div>
                <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                  <label className="text-[8px] font-bold text-gray-400">CELL CONTACT DIGITS</label>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="bg-transparent text-xs font-semibold tracking-wider p-0.5 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                <label className="text-[8px] font-bold text-gray-400">STREET ADDRESS & UNIT DETAILS</label>
                <input
                  id="chk-address"
                  type="text"
                  value={addressLine}
                  onChange={e => setAddressLine(e.target.value)}
                  className="bg-transparent text-xs font-semibold tracking-wider p-0.5 focus:outline-none uppercase"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                  <label className="text-[8px] font-bold text-gray-400">CITY</label>
                  <input
                    id="chk-city"
                    type="text"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className="bg-transparent text-xs font-semibold tracking-wider p-0.5 focus:outline-none uppercase"
                  />
                </div>
                <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                  <label className="text-[8px] font-bold text-gray-400">STATE REGION</label>
                  <input
                    id="chk-state"
                    type="text"
                    value={state}
                    onChange={e => setState(e.target.value)}
                    className="bg-transparent text-xs font-semibold tracking-wider p-0.5 focus:outline-none uppercase"
                  />
                </div>
                <div className="flex flex-col border-b border-gray-200 focus-within:border-black py-1">
                  <label className="text-[8px] font-bold text-gray-400">POSTAL AREA CODE</label>
                  <input
                    id="chk-postal"
                    type="text"
                    value={postal}
                    onChange={e => setPostal(e.target.value)}
                    className="bg-transparent text-xs font-semibold tracking-wider p-0.5 focus:outline-none"
                  />
                </div>
              </div>

              <button
                id="address-next-btn"
                onClick={handleNextStep}
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white font-bold rounded text-xs tracking-widest uppercase cursor-pointer transition-colors mt-4"
              >
                PROCEED TO SHIPPING METHOD
              </button>
            </div>
          )}

          {step === 'shipping' && (
            <div className="space-y-6 select-none">
              <h2 className="font-serif font-black text-base text-gray-950 border-b border-gray-100 pb-3">
                CHOOSE TRANSACTION CARRIER
              </h2>

              <div className="space-y-4">
                {/* Method 1: Standard */}
                <div
                  id="shipping-option-standard"
                  onClick={() => setShippingMethod('standard')}
                  className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                    shippingMethod === 'standard' ? 'border-black bg-neutral-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shippingMethod === 'standard' ? 'border-black' : 'border-gray-300'}`}>
                      {shippingMethod === 'standard' && <div className="w-2 h-2 rounded-full bg-black" />}
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-black">COMPLEMENTARY BOUTIQUE DELIVERY</span>
                      <span className="text-[10px] text-gray-400 font-medium mt-0.5 block">Estimated 3 to 5 operational business days. Fully Insured.</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-black">{useSpecifiedHardDemo ? 'FREE' : formatPrice(0)}</span>
                </div>

                {/* Method 2: Express */}
                <div
                  id="shipping-option-express"
                  onClick={() => setShippingMethod('express')}
                  className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                    shippingMethod === 'express' ? 'border-black bg-neutral-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shippingMethod === 'express' ? 'border-black' : 'border-gray-300'}`}>
                      {shippingMethod === 'express' && <div className="w-2 h-2 rounded-full bg-black" />}
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-neutral-900">PRIORITY BOUTIQUE EXPRESS COURIER</span>
                      <span className="text-[10px] text-gray-400 font-medium mt-0.5 block">Guaranteed delivery within 48 Hours. Signature Required.</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-black">{useSpecifiedHardDemo ? '₹1,500' : formatPrice(30.00)}</span>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-100">
                <button
                  id="shipping-prev-btn"
                  onClick={handlePrevStep}
                  className="flex-1 py-3.5 bg-neutral-100 hover:bg-neutral-250 text-neutral-800 text-xs font-bold tracking-widest rounded uppercase cursor-pointer"
                >
                  BACK
                </button>
                <button
                  id="shipping-next-btn"
                  onClick={handleNextStep}
                  className="flex-1 py-3.5 bg-black hover:bg-neutral-800 text-white text-xs font-bold tracking-widest rounded uppercase cursor-pointer"
                >
                  CONTINUE
                </button>
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              <h2 className="font-serif font-black text-base text-gray-950 border-b border-gray-100 pb-3">
                SECURE PAYMENT GATEWAY
              </h2>

              <p className="normal-case text-xs text-gray-500 leading-relaxed font-light">
                Clicking below will open the <strong>Razorpay Secure Checkout</strong> — India's trusted payment gateway. Pay via UPI, Card, Net Banking, or Wallet.
              </p>

              <div className="bg-neutral-50 p-5 rounded-lg border border-gray-200 flex items-start gap-3 select-none">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold block text-black">TEST MODE ACTIVE</span>
                  <span className="text-[10.5px] text-gray-500 font-normal normal-case leading-relaxed block mt-1">
                    Use test card <strong>4111 1111 1111 1111</strong>, any future expiry, any CVV. No real charges will be made.
                  </span>
                </div>
              </div>

              {/* Amount Preview */}
              <div className="bg-black text-white rounded-lg p-4 flex items-center justify-between select-none">
                <span className="text-[10px] font-bold tracking-widest text-gray-300">PAYABLE AMOUNT</span>
                <span className="text-lg font-black font-sans">
                  {useSpecifiedHardDemo ? `₹${grandTotalINR.toLocaleString('en-IN')}` : `₹${Math.round(regularGrandTotal * 82.5).toLocaleString('en-IN')}`}
                </span>
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-100 select-none">
                <button
                  id="payment-prev-btn"
                  onClick={handlePrevStep}
                  className="flex-1 py-3.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold tracking-widest rounded-md uppercase cursor-pointer"
                >
                  BACK
                </button>
                <button
                  id="payment-trigger-btn"
                  onClick={executePaymentSimulation}
                  className="flex-grow flex items-center justify-center gap-2 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold tracking-widest rounded-md uppercase shadow-md cursor-pointer transition-colors"
                >
                  <CreditCard className="w-4 h-4" />
                  PAY WITH RAZORPAY
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Column 2: Order Summary (Lg: 5/12) */}
        <div className="lg:col-span-5 select-text">

          <div className="bg-white p-5 sm:p-6 border border-gray-100 rounded-lg shadow-sm uppercase tracking-wider">
            <h3 className="font-serif font-black text-sm text-gray-950 border-b border-gray-100 pb-4 mb-4 select-none">
              TRANSACTION SUMMARY
            </h3>

            {/* Item list */}
            <div className="space-y-4 pb-4 border-b border-gray-100">

              {useSpecifiedHardDemo ? (
                defaultCheckoutItems.map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-14 h-18 object-cover rounded bg-neutral-50 shrink-0"
                    />
                    <div className="flex-grow">
                      <h4 className="font-serif font-bold text-xs text-black">{item.title}</h4>
                      <p className="text-[8px] font-bold text-gray-400 mt-1">SIZE: {item.size} / COLOR: {item.color}</p>
                      <span className="text-[11px] font-bold text-gray-900 block mt-0.5">₹{item.priceINR.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                ))
              ) : (
                cart.map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      referrerPolicy="no-referrer"
                      className="w-14 h-18 object-cover rounded bg-neutral-50 shrink-0"
                    />
                    <div className="flex-grow">
                      <h4 className="font-sans font-bold text-xs text-neutral-800">{item.product.title}</h4>
                      <p className="text-[8px] font-semibold text-gray-400 mt-1">
                        QTY: {item.quantity} / SIZE: {item.selectedSize} / COLOR:{' '}
                        <span className="inline-block w-2 h-2 rounded-full align-middle border" style={{ backgroundColor: item.selectedColor }} />
                      </p>
                      <span className="text-xs font-bold text-gray-900 block mt-0.5">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  </div>
                ))
              )}

            </div>

            {/* Price breakdown */}
            <div className="space-y-2.5 text-xs pb-4 border-b border-gray-100 font-medium">
              <div className="flex justify-between text-gray-500">
                <span>SUBTOTAL</span>
                <span>{useSpecifiedHardDemo ? `₹${totalOriginalINR.toLocaleString('en-IN')}` : formatPrice(regularSubtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>BOUTIQUE CARRIER RATE</span>
                <span>
                  {useSpecifiedHardDemo
                    ? (shippingChargeINR === 0 ? 'FREE' : `₹${shippingChargeINR.toLocaleString('en-IN')}`)
                    : (regularShipping === 0 ? 'COMPLEMENTARY' : formatPrice(regularShipping))}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-baseline pt-4">
              <span className="font-serif font-black text-xs text-gray-950">TOTAL AMOUNT</span>
              <span className="text-base sm:text-lg font-black text-black font-sans">
                {useSpecifiedHardDemo ? `₹${grandTotalINR.toLocaleString('en-IN')}` : formatPrice(regularGrandTotal)}
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Payment Success Overlay */}
      {isSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-auto" id="checkout-success-popup">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md"></div>

          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-lg w-full relative z-10 animate-fade-in select-none text-center uppercase tracking-widest border border-gray-100">

            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow">
              <Check className="w-7 h-7" />
            </div>

            <span className="text-[10px] font-black text-emerald-600 tracking-[0.3em] block mb-1">TRANSACTION CONFIRMED</span>
            <h2 className="font-serif font-black text-lg sm:text-2xl text-gray-950 tracking-widest uppercase mb-4">
              PAYMENT SUCCESSFUL!
            </h2>

            <p className="text-xs normal-case text-gray-500 leading-relaxed font-light mb-8 max-w-sm mx-auto">
              Your purchase ledger is registered in our heritage archives and assigned tracking parameters. Thank you for choosing <strong>Lumière</strong>.
            </p>

            <div className="space-y-4 max-w-sm mx-auto">
              <div className="bg-gray-50 p-4 border border-gray-200 rounded text-left text-[10px] font-bold text-gray-600 tracking-wider leading-relaxed space-y-1 font-sans">
                <div className="flex justify-between">
                  <span>ORDER ID</span>
                  <span className="text-black font-extrabold">LM-9{Math.floor(1000 + Math.random() * 9000)}</span>
                </div>
                <div className="flex justify-between">
                  <span>DELIVERY COURIER</span>
                  <span className="text-black font-extrabold">{shippingMethod === 'express' ? 'EXPRESS 48HR' : 'BOUTIQUE STANDARD'}</span>
                </div>
                <div className="flex justify-between">
                  <span>RAZORPAY REF</span>
                  <span className="text-black font-extrabold truncate ml-2 max-w-[160px]">{paymentId || `SIM-${Math.floor(100000 + Math.random() * 900000)}`}</span>
                </div>
              </div>

              <button
                id="success-continue-btn"
                onClick={handleSuccessFinished}
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white font-bold rounded text-xs tracking-widest uppercase cursor-pointer shadow-lg transition-colors mt-4"
              >
                VISIT ORDER ARCHIVE
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};