import React, { useState } from 'react';
import {
  ChevronLeft,
  MapPin,
  CheckCircle2,
  Navigation,
  Banknote,
  Smartphone,
  CreditCard,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CheckoutScreen: React.FC = () => {
  const {
    user,
    cart,
    appliedCoupon,
    placeOrder,
    setCustomerScreen,
  } = useApp();

  const [selectedAddress, setSelectedAddress] = useState(
    user.addresses[0]?.fullAddress || '123, Krishna Nagar, Near City Mall, Meerut, Uttar Pradesh - 250001'
  );
  const [showMapPicker, setShowMapPicker] = useState(false);
  const [mapPinPos, setMapPinPos] = useState({ x: 50, y: 50 });

  const [deliveryOption, setDeliveryOption] = useState<
    'Express Delivery (2-4 Hours)' | 'Free Delivery (Above ₹200)'
  >('Free Delivery (Above ₹200)');

  const [paymentMethod, setPaymentMethod] = useState<
    'Cash on Delivery' | 'UPI / Google Pay' | 'Credit / Debit Card' | 'Net Banking'
  >('Cash on Delivery'); // Default Cash On Delivery as explicitly requested!

  const subTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const deliveryFee =
    deliveryOption === 'Express Delivery (2-4 Hours)'
      ? 20
      : subTotal >= 200
      ? 0
      : 20;

  let discountAmount = 0;
  if (appliedCoupon) {
    discountAmount =
      appliedCoupon.discountType === 'flat'
        ? appliedCoupon.discountValue
        : Math.round((subTotal * appliedCoupon.discountValue) / 100);
  }

  const totalAmount = Math.max(0, subTotal + deliveryFee - discountAmount);

  const handlePlaceOrder = () => {
    placeOrder(selectedAddress, paymentMethod, deliveryOption);
    setCustomerScreen('order_tracking');
  };

  return (
    <div className="w-full h-full min-h-[680px] bg-slate-50 text-slate-800 flex flex-col justify-between overflow-x-hidden pb-24">
      
      {/* Header matching reference screenshot */}
      <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <button
          onClick={() => setCustomerScreen('cart')}
          className="p-2 rounded-full hover:bg-slate-100 text-slate-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
          Checkout
        </h3>

        <div className="w-8" />
      </div>

      <div className="p-4 space-y-4">
        
        {/* Delivery Address Card matching reference screenshot */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
              Delivery Address
            </span>
            <button
              onClick={() => setShowMapPicker(true)}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Change
            </button>
          </div>

          <div className="flex items-start space-x-2.5 pt-1">
            <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-xs text-slate-700">
              <p className="font-bold text-slate-900">{user.name}</p>
              <p className="leading-relaxed">{selectedAddress}</p>
              <p className="text-[11px] text-slate-500 font-medium">{user.phone}</p>
            </div>
          </div>

          <button
            onClick={() => setShowMapPicker(true)}
            className="w-full mt-2 py-2 px-3 bg-sky-50 border border-sky-200 text-blue-700 font-bold text-xs rounded-xl flex items-center justify-center space-x-1.5 hover:bg-sky-100 transition-colors"
          >
            <Navigation className="w-3.5 h-3.5 text-blue-600" />
            <span>Set Precise Location on Map</span>
          </button>
        </div>

        {/* Delivery Options matching reference screenshot */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-3">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
            Delivery Options
          </span>

          <div className="space-y-2">
            <label
              onClick={() => setDeliveryOption('Express Delivery (2-4 Hours)')}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                deliveryOption === 'Express Delivery (2-4 Hours)'
                  ? 'border-blue-600 bg-blue-50/60 font-bold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-2 text-xs">
                <input
                  type="radio"
                  name="deliveryOpt"
                  checked={deliveryOption === 'Express Delivery (2-4 Hours)'}
                  onChange={() => {}}
                  className="accent-blue-600"
                />
                <span>Express Delivery (Within 2-4 Hours)</span>
              </div>
              <span className="text-xs font-extrabold text-blue-700">₹20</span>
            </label>

            <label
              onClick={() => setDeliveryOption('Free Delivery (Above ₹200)')}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                deliveryOption === 'Free Delivery (Above ₹200)'
                  ? 'border-blue-600 bg-blue-50/60 font-bold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-2 text-xs">
                <input
                  type="radio"
                  name="deliveryOpt"
                  checked={deliveryOption === 'Free Delivery (Above ₹200)'}
                  onChange={() => {}}
                  className="accent-blue-600"
                />
                <span>Free Delivery (Above ₹200)</span>
              </div>
              <span className="text-xs font-extrabold text-emerald-600">FREE</span>
            </label>
          </div>
        </div>

        {/* Payment Methods matching reference screenshot */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-3">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
            Payment Method
          </span>

          <div className="space-y-2">
            <label
              onClick={() => setPaymentMethod('Cash on Delivery')}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                paymentMethod === 'Cash on Delivery'
                  ? 'border-blue-600 bg-blue-50/60 font-bold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-2.5 text-xs">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'Cash on Delivery'}
                  onChange={() => {}}
                  className="accent-blue-600"
                />
                <Banknote className="w-4 h-4 text-emerald-600" />
                <span>Cash on Delivery</span>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full">
                Recommended
              </span>
            </label>

            <label
              onClick={() => setPaymentMethod('UPI / Google Pay')}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                paymentMethod === 'UPI / Google Pay'
                  ? 'border-blue-600 bg-blue-50/60 font-bold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-2.5 text-xs">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'UPI / Google Pay'}
                  onChange={() => {}}
                  className="accent-blue-600"
                />
                <Smartphone className="w-4 h-4 text-blue-600" />
                <span>UPI / Google Pay / PhonePe</span>
              </div>
            </label>

            <label
              onClick={() => setPaymentMethod('Credit / Debit Card')}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                paymentMethod === 'Credit / Debit Card'
                  ? 'border-blue-600 bg-blue-50/60 font-bold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-2.5 text-xs">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'Credit / Debit Card'}
                  onChange={() => {}}
                  className="accent-blue-600"
                />
                <CreditCard className="w-4 h-4 text-indigo-600" />
                <span>Debit / Credit Card</span>
              </div>
            </label>

            <label
              onClick={() => setPaymentMethod('Net Banking')}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                paymentMethod === 'Net Banking'
                  ? 'border-blue-600 bg-blue-50/60 font-bold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-2.5 text-xs">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'Net Banking'}
                  onChange={() => {}}
                  className="accent-blue-600"
                />
                <Building2 className="w-4 h-4 text-slate-600" />
                <span>Net Banking</span>
              </div>
            </label>
          </div>
        </div>

        {/* Security badge */}
        <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-500 pt-1">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          <span>100% Safe & Contactless Delivery</span>
        </div>

      </div>

      {/* Sticky Action Footer matching reference screenshot */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 z-40 flex items-center justify-between">
        <div>
          <p className="text-[10px] text-slate-500 font-medium uppercase">Total Amount</p>
          <p className="text-lg font-black text-blue-700">₹{totalAmount}</p>
        </div>

        <button
          onClick={handlePlaceOrder}
          className="py-3.5 px-8 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-xl shadow-blue-500/30 flex items-center space-x-2 transition-all active:scale-95"
        >
          <span>Place Order</span>
        </button>
      </div>

      {/* Google Maps Location Picker Modal */}
      {showMapPicker && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col space-y-3 p-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase">
                Select Doorstep Location
              </h4>
              <button
                onClick={() => setShowMapPicker(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            {/* Canvas Interactive Map Simulator */}
            <div
              className="relative w-full h-56 bg-slate-200 rounded-2xl overflow-hidden cursor-crosshair border border-slate-300"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setMapPinPos({
                  x: ((e.clientX - rect.left) / rect.width) * 100,
                  y: ((e.clientY - rect.top) / rect.height) * 100,
                });
              }}
            >
              {/* Map background grid simulation */}
              <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px] opacity-40 bg-emerald-100" />
              
              {/* Simulated streets */}
              <div className="absolute top-1/2 left-0 right-0 h-4 bg-slate-300 transform -rotate-12" />
              <div className="absolute top-0 bottom-0 left-1/3 w-5 bg-slate-300" />

              {/* Pin Marker */}
              <div
                className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-300 pointer-events-none"
                style={{ left: `${mapPinPos.x}%`, top: `${mapPinPos.y}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white p-1.5 shadow-xl flex items-center justify-center animate-bounce">
                  <MapPin className="w-5 h-5 fill-white text-blue-600" />
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              Tap anywhere on the map to place your delivery marker.
            </p>

            <button
              onClick={() => {
                setSelectedAddress(
                  `House #${Math.floor(Math.random() * 90) + 10}, Krishna Nagar, Sector 3, Meerut (GPS Verified)`
                );
                setShowMapPicker(false);
              }}
              className="w-full py-3 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-1"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm Location Pin</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
