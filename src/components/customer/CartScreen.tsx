import React, { useState } from 'react';
import {
  ChevronLeft,
  Trash2,
  Minus,
  Plus,
  Tag,
  ShoppingBag,
  ArrowRight,
  Check,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WaterBottle3D } from '../WaterBottle3D';

export const CartScreen: React.FC = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    setCustomerScreen,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useApp();

  const [couponCodeInput, setCouponCodeInput] = useState('AQUA50');
  const [couponMsg, setCouponMsg] = useState<{ success: boolean; text: string } | null>(null);

  const subTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const deliveryFee = subTotal >= 200 || subTotal === 0 ? 0 : 20;

  let discountAmount = 0;
  if (appliedCoupon) {
    discountAmount =
      appliedCoupon.discountType === 'flat'
        ? appliedCoupon.discountValue
        : Math.round((subTotal * appliedCoupon.discountValue) / 100);
  }

  const totalAmount = Math.max(0, subTotal + deliveryFee - discountAmount);

  const handleApplyCouponCode = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponCodeInput);
    setCouponMsg({ success: res.success, text: res.message });
  };

  return (
    <div className="w-full h-full min-h-[680px] bg-slate-50 text-slate-800 flex flex-col justify-between overflow-x-hidden pb-24">
      
      {/* Header matching reference image */}
      <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <button
          onClick={() => setCustomerScreen('home')}
          className="p-2 rounded-full hover:bg-slate-100 text-slate-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="text-center">
          <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
            My Cart
          </h3>
          <p className="text-[10px] text-slate-500 font-medium">
            {cart.reduce((sum, i) => sum + i.quantity, 0)} Items
          </p>
        </div>

        <div className="w-8" />
      </div>

      {cart.length === 0 ? (
        <div className="p-8 text-center my-auto space-y-4">
          <div className="w-20 h-20 rounded-full bg-blue-50 text-blue-500 mx-auto flex items-center justify-center">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-slate-900">Your Cart is Empty</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Add pristine water bottles or 20L jars to your cart to continue.
            </p>
          </div>
          <button
            onClick={() => setCustomerScreen('home')}
            className="px-6 py-3 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md hover:bg-blue-700 transition-colors"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="p-4 space-y-4">
          
          {/* Cart Item List matching reference screenshot */}
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-2xs flex items-center space-x-3"
              >
                {/* 3D Bottle Thumbnail */}
                <div className="w-14 h-16 bg-slate-50 rounded-xl p-1 flex items-center justify-center shrink-0 border border-slate-100">
                  <WaterBottle3D type={item.product.imageType} size="sm" />
                </div>

                {/* Details */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-tight">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-slate-500">
                        {item.product.packDetails}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-slate-400 hover:text-rose-500 p-1 transition-colors"
                      title="Remove product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-extrabold text-blue-700">
                      ₹{item.product.price}
                    </span>

                    {/* Quantity controls */}
                    <div className="flex items-center space-x-2 bg-slate-100 px-2 py-1 rounded-xl border border-slate-200">
                      <button
                        onClick={() =>
                          updateCartQuantity(item.product.id, item.quantity - 1)
                        }
                        className="w-5 h-5 rounded-lg bg-white text-slate-700 flex items-center justify-center shadow-xs font-bold hover:bg-slate-200"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-slate-900 min-w-[14px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateCartQuantity(item.product.id, item.quantity + 1)
                        }
                        className="w-5 h-5 rounded-lg bg-white text-slate-700 flex items-center justify-center shadow-xs font-bold hover:bg-slate-200"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-black text-slate-900 min-w-[50px] text-right">
                      ₹{item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Apply Coupon Box matching reference screenshot */}
          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-800">
              <Tag className="w-3.5 h-3.5 text-blue-600" />
              <span>Apply Coupon</span>
            </div>

            {appliedCoupon ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center justify-between text-xs text-emerald-800 font-bold">
                <div className="flex items-center space-x-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>{appliedCoupon.code} Applied</span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-[11px] text-rose-600 underline hover:text-rose-700 font-semibold"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCouponCode} className="flex items-center gap-2">
                <input
                  type="text"
                  value={couponCodeInput}
                  onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500 uppercase"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Apply
                </button>
              </form>
            )}

            {couponMsg && (
              <p
                className={`text-[11px] font-medium ${
                  couponMsg.success ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {couponMsg.text}
              </p>
            )}
          </div>

          {/* Bill Summary Breakdown matching reference screenshot */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-2.5">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide pb-1 border-b border-slate-100">
              Bill Details
            </h4>

            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Sub Total</span>
              <span className="font-semibold text-slate-800">₹{subTotal}</span>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Delivery Charges</span>
              <span className="font-semibold text-slate-800">
                {deliveryFee === 0 ? (
                  <span className="text-emerald-600 font-bold uppercase">FREE</span>
                ) : (
                  `₹${deliveryFee}`
                )}
              </span>
            </div>

            {discountAmount > 0 && (
              <div className="flex items-center justify-between text-xs text-emerald-600 font-bold">
                <span>Discount</span>
                <span>-₹{discountAmount}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
              <span>Total Amount</span>
              <span className="text-base text-blue-700">₹{totalAmount}</span>
            </div>
          </div>

        </div>
      )}

      {/* Sticky Bottom Action Button matching reference screenshot */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 z-40">
          <button
            onClick={() => setCustomerScreen('checkout')}
            className="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-xl shadow-blue-500/25 flex items-center justify-center space-x-2 transition-all active:scale-95"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
