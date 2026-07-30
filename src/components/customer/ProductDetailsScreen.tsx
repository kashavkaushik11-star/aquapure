import React, { useState } from 'react';
import {
  ChevronLeft,
  Share2,
  Heart,
  Star,
  ShieldCheck,
  Clock,
  Package,
  Award,
  Minus,
  Plus,
  ShoppingBag,
  CheckCircle,
  Edit3,
  X,
  Check,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WaterBottle3D } from '../WaterBottle3D';
import { ProductImage } from '../ProductImage';
import { WaterSplashEffect } from '../WaterSplashEffect';

export const ProductDetailsScreen: React.FC = () => {
  const { selectedProduct, setCustomerScreen, addToCart, updateProduct } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showSplash, setShowSplash] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  // Price Editing Modal State
  const [isEditingPrice, setIsEditingPrice] = useState(false);
  const [editPriceVal, setEditPriceVal] = useState('');
  const [editOriginalPriceVal, setEditOriginalPriceVal] = useState('');

  if (!selectedProduct) {
    return (
      <div className="p-6 text-center text-slate-500">
        <p>Product not found.</p>
        <button
          onClick={() => setCustomerScreen('home')}
          className="mt-3 px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const totalPrice = selectedProduct.price * quantity;

  const handleAddToCart = () => {
    setShowSplash(true);
    addToCart(selectedProduct, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  return (
    <div className="w-full h-full min-h-[680px] bg-slate-50 text-slate-800 flex flex-col justify-between relative overflow-x-hidden pb-24">
      <WaterSplashEffect active={showSplash} onComplete={() => setShowSplash(false)} />

      {/* Added Toast Alert */}
      {addedToast && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow-xl border border-sky-400 flex items-center space-x-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-cyan-400" />
          <span>Added {quantity} x {selectedProduct.name} to Cart!</span>
        </div>
      )}

      {/* Top Navigation Bar matching reference image */}
      <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <button
          onClick={() => setCustomerScreen('home')}
          className="p-2 rounded-full hover:bg-slate-100 text-slate-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h3 className="text-xs font-extrabold text-slate-800 tracking-wide uppercase">
          Product Details
        </h3>

        <div className="flex items-center space-x-1">
          <button className="p-2 rounded-full hover:bg-slate-100 text-slate-600">
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-600"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFavorite ? 'fill-rose-500 text-rose-500' : ''
              }`}
            />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-5">
        
        {/* Large 3D Bottle Showcase Spotlight Card matching reference image */}
        <div className="relative w-full h-72 rounded-3xl bg-gradient-to-b from-sky-900 via-blue-900 to-indigo-950 p-6 flex items-center justify-center shadow-xl border border-sky-400/30 overflow-hidden">
          {/* Spotlight Radial Background Glow */}
          <div className="absolute inset-0 bg-radial from-cyan-400/30 via-sky-500/10 to-transparent pointer-events-none" />
          
          {/* Water Splash Ripple in Showcase */}
          <div className="absolute bottom-6 w-48 h-8 bg-cyan-400/20 rounded-full blur-md flex items-center justify-center animate-pulse" />

          {/* Photorealistic Product Image */}
          <div className="relative z-10 w-56 h-56 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
            <ProductImage product={selectedProduct} size="full" fitMode="cover" />
          </div>
        </div>

        {/* Title & Price Header */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h1 className="text-xl font-extrabold text-slate-900 leading-tight">
                {selectedProduct.name}
              </h1>
              <p className="text-xs font-medium text-slate-500">
                {selectedProduct.packDetails}
              </p>
            </div>

            <div className="text-right">
              <div className="flex items-center justify-end space-x-1">
                <p className="text-xl font-black text-blue-600">₹{selectedProduct.price}</p>
                <button
                  onClick={() => {
                    setEditPriceVal(selectedProduct.price.toString());
                    setEditOriginalPriceVal(selectedProduct.originalPrice ? selectedProduct.originalPrice.toString() : '');
                    setIsEditingPrice(true);
                  }}
                  className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors ml-1"
                  title="Customize Price (अपने हिसाब से रेट रखें)"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
              {selectedProduct.originalPrice && (
                <p className="text-xs text-slate-400 line-through">
                  ₹{selectedProduct.originalPrice}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-slate-100">
            <div className="flex items-center space-x-1.5 bg-amber-50 text-amber-800 px-2.5 py-1 rounded-full text-xs font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{selectedProduct.rating}</span>
              <span className="text-[10px] text-amber-600 font-normal">
                ({selectedProduct.reviewCount} reviews)
              </span>
            </div>

            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
              In Stock
            </span>
          </div>
        </div>

        {/* Trust Badges matching reference screenshot */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white p-2.5 rounded-2xl border border-slate-200/80 text-center space-y-1 shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <p className="text-[9px] font-bold text-slate-800 leading-tight">
              100% Pure & Safe
            </p>
          </div>

          <div className="bg-white p-2.5 rounded-2xl border border-slate-200/80 text-center space-y-1 shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-cyan-50 text-cyan-600 mx-auto flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-[9px] font-bold text-slate-800 leading-tight">
              On Time Delivery
            </p>
          </div>

          <div className="bg-white p-2.5 rounded-2xl border border-slate-200/80 text-center space-y-1 shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 mx-auto flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
            <p className="text-[9px] font-bold text-slate-800 leading-tight">
              Secure Packaging
            </p>
          </div>

          <div className="bg-white p-2.5 rounded-2xl border border-slate-200/80 text-center space-y-1 shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <p className="text-[9px] font-bold text-slate-800 leading-tight">
              Best Price Guarantee
            </p>
          </div>
        </div>

        {/* Quantity Selector & Description */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
              Select Quantity
            </span>

            <div className="flex items-center space-x-3 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-xl bg-white text-slate-700 shadow-2xs flex items-center justify-center hover:bg-slate-200 font-bold"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-sm font-extrabold text-slate-900 min-w-[20px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-xl bg-white text-slate-700 shadow-2xs flex items-center justify-center hover:bg-slate-200 font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-800">Product Overview</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedProduct.description}
            </p>
          </div>
        </div>

      </div>

      {/* Sticky Bottom Action matching reference image */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 space-y-2 z-40">
        <button
          onClick={handleAddToCart}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-500 text-white font-extrabold text-sm shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 flex items-center justify-between transition-all active:scale-95"
        >
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Cart</span>
          </div>
          <span className="text-base font-black">₹{totalPrice}</span>
        </button>

        <p className="text-[11px] text-center text-slate-500 font-medium">
          🚚 Free Delivery on orders above ₹200
        </p>
      </div>

      {/* ==================== PRICE EDIT MODAL ==================== */}
      {isEditingPrice && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-slate-200 space-y-4 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsEditingPrice(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 border-b border-slate-100 pb-3">
              <div className="w-10 h-12 shrink-0 bg-sky-50 rounded-xl flex items-center justify-center p-1 border border-sky-100">
                <WaterBottle3D type={selectedProduct.imageType} size="sm" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  Customize Price
                </span>
                <h3 className="text-sm font-black text-slate-900 leading-tight mt-0.5">
                  {selectedProduct.name}
                </h3>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const p = parseFloat(editPriceVal);
                if (isNaN(p) || p < 0) return;
                const op = editOriginalPriceVal ? parseFloat(editOriginalPriceVal) : undefined;
                updateProduct(selectedProduct.id, {
                  price: p,
                  originalPrice: op,
                });
                setIsEditingPrice(false);
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Custom Unit Price (₹) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">₹</span>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    value={editPriceVal}
                    onChange={(e) => setEditPriceVal(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-black text-slate-900 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Original M.R.P. (₹) <span className="text-[10px] text-slate-400 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">₹</span>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    value={editOriginalPriceVal}
                    onChange={(e) => setEditOriginalPriceVal(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setIsEditingPrice(false)}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-black rounded-xl shadow-md shadow-blue-500/30 hover:opacity-95 transition-all flex items-center justify-center space-x-1"
                >
                  <Check className="w-4 h-4" />
                  <span>Update Price</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
