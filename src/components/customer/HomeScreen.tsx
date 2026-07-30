import React, { useState } from 'react';
import {
  MapPin,
  Search,
  Bell,
  Sparkles,
  ChevronRight,
  Plus,
  Star,
  Tag,
  CheckCircle2,
  PhoneCall,
  Building,
  Edit3,
  X,
  Check,
  RotateCcw,
  Droplets,
  GlassWater,
  Milk,
  FlaskConical,
  Cylinder,
  Container,
  Truck,
  RefreshCw,
  BadgePercent,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WaterBottle3D } from '../WaterBottle3D';
import { ProductImage } from '../ProductImage';
import { ProductCategory, Product } from '../../types';

export const HomeScreen: React.FC = () => {
  const {
    products,
    setSelectedProduct,
    setCustomerScreen,
    addToCart,
    user,
    notifications,
    updateProduct,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // Custom Price Editing State
  const [editingPriceProduct, setEditingPriceProduct] = useState<Product | null>(null);
  const [newPrice, setNewPrice] = useState<string>('');
  const [newOriginalPrice, setNewOriginalPrice] = useState<string>('');
  const [priceToast, setPriceToast] = useState<string | null>(null);

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  const categories: {
    label: string;
    catKey: ProductCategory | 'All';
    icon: React.ReactNode;
  }[] = [
    {
      label: 'All',
      catKey: 'All',
      icon: (
        <img
          src="https://i.ibb.co/Lh2GTVmH/icon.png"
          alt="All"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      label: '250ml Bottle',
      catKey: '250ml',
      icon: (
        <img
          src="https://i.ibb.co/Lh2GTVmH/icon.png"
          alt="250ml Bottle"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      label: '500ml Bottle',
      catKey: '500ml',
      icon: (
        <img
          src="https://i.ibb.co/Lh2GTVmH/icon.png"
          alt="500ml Bottle"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      label: '1 Litre Bottle',
      catKey: '1L',
      icon: (
        <img
          src="https://i.ibb.co/Lh2GTVmH/icon.png"
          alt="1 Litre Bottle"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      label: '2 Litre Bottle',
      catKey: '2L',
      icon: (
        <img
          src="https://i.ibb.co/Lh2GTVmH/icon.png"
          alt="2 Litre Bottle"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      label: '20 Litre Jar',
      catKey: '20L Jar',
      icon: (
        <img
          src="https://i.ibb.co/Lh2GTVmH/icon.png"
          alt="20 Litre Jar"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      label: 'Bulk Order',
      catKey: 'Bulk Order',
      icon: (
        <img
          src="https://i.ibb.co/Lh2GTVmH/icon.png"
          alt="Bulk Order"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      label: 'Subscription',
      catKey: 'Subscription',
      icon: (
        <img
          src="https://i.ibb.co/Lh2GTVmH/icon.png"
          alt="Subscription"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      label: 'Offers',
      catKey: 'Offers',
      icon: (
        <img
          src="https://i.ibb.co/Lh2GTVmH/icon.png"
          alt="Offers"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ),
    },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCustomerScreen('product_details');
  };

  const openPriceEditor = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    setEditingPriceProduct(product);
    setNewPrice(product.price.toString());
    setNewOriginalPrice(product.originalPrice ? product.originalPrice.toString() : '');
  };

  const handleSaveCustomPrice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPriceProduct) return;

    const priceNum = parseFloat(newPrice);
    if (isNaN(priceNum) || priceNum < 0) {
      alert('Please enter a valid price amount');
      return;
    }

    const origPriceNum = newOriginalPrice ? parseFloat(newOriginalPrice) : undefined;

    updateProduct(editingPriceProduct.id, {
      price: priceNum,
      originalPrice: origPriceNum,
    });

    setPriceToast(`Updated price for ${editingPriceProduct.name} to ₹${priceNum}`);
    setEditingPriceProduct(null);
    setTimeout(() => setPriceToast(null), 3000);
  };

  return (
    <div className="w-full h-full min-h-[680px] bg-slate-50 text-slate-800 flex flex-col pb-20 overflow-x-hidden relative">
      {/* Toast Alert for Price Updates */}
      {priceToast && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow-2xl border border-cyan-400 flex items-center space-x-2 animate-bounce">
          <Check className="w-4 h-4 text-cyan-400" />
          <span>{priceToast}</span>
        </div>
      )}

      {/* Top Header Location & Notifications */}
      <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-sky-950 text-white p-4 pt-4 pb-6 rounded-b-[32px] shadow-2xl border-b border-sky-400/20 space-y-4">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h1 className="text-base font-black tracking-wide text-white font-sans">
                  AQUAPURE
                </h1>
                <span className="text-[9px] font-extrabold uppercase text-cyan-300 bg-cyan-950/90 border border-cyan-400/30 px-2 py-0.5 rounded-full tracking-wider shadow-xs">
                  PURE LIFE
                </span>
              </div>
              <p className="text-[10px] text-sky-200/80 font-medium">
                Certified Natural Mineral Water
              </p>
            </div>
          </div>

          <button
            onClick={() => setCustomerScreen('notifications')}
            className="relative p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all active:scale-95 shadow-xs backdrop-blur-md"
          >
            <Bell className="w-4 h-4 text-sky-200" />
            {unreadNotifCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-cyan-400 ring-2 ring-slate-950" />
            )}
          </button>
        </div>

        {/* Search Bar with Premium Glassmorphism */}
        <div className="relative flex items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pure water, bottles, jars..."
            className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-xs text-white placeholder-sky-200/60 focus:outline-none focus:bg-white/15 focus:border-cyan-400/50 transition-all shadow-inner backdrop-blur-md"
          />
          <Search className="w-4 h-4 text-cyan-300 absolute left-3.5 pointer-events-none" />
        </div>
      </div>

      <div className="px-4 -mt-3 space-y-5">
        
        {/* Featured Banner with Ultra-Premium Dark Luxury Gradient */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 text-white shadow-2xl border border-cyan-400/30">
          <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 -top-10 w-32 h-32 bg-blue-500/15 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-1.5 max-w-[190px]">
              <span className="text-[9px] font-black tracking-widest text-cyan-300 uppercase flex items-center gap-1 bg-cyan-950/80 px-2 py-0.5 rounded-full w-fit border border-cyan-400/30">
                <Sparkles className="w-2.5 h-2.5 text-cyan-300" />
                PREMIUM QUALITY
              </span>
              <h2 className="text-base font-black leading-tight text-white tracking-tight">
                100% Pure & Healthy Mineral Water
              </h2>
              <p className="text-[10px] text-sky-200/80 font-medium leading-normal">
                Multi-stage micro-filtered with balanced natural minerals.
              </p>

              <button
                onClick={() => {
                  if (products[0]) handleProductClick(products[0]);
                }}
                className="mt-2.5 px-4 py-2 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-600 rounded-xl text-[11px] font-black text-slate-950 shadow-lg shadow-cyan-500/25 hover:brightness-110 transition-all flex items-center space-x-1 active:scale-95"
              >
                <span>Explore Products</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Real Product Bottle Banner Illustration */}
            <div className="w-28 h-28 flex items-center justify-center shrink-0 drop-shadow-2xl">
              <ProductImage
                product={{
                  imageType: 'bottle_1000',
                  imageUrl: 'https://i.ibb.co/5h71xWDk/Chat-GPT-Image-Jul-30-2026-11-47-37-AM.png',
                  name: '1 Litre Pure Water',
                }}
                size="full"
              />
            </div>
          </div>
        </div>

        {/* Categories Section with Premium Pills */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-slate-800 tracking-wider uppercase">Categories</h3>
            <button
              onClick={() => setActiveCategory('All')}
              className="text-[11px] font-bold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
            >
              View All
            </button>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none scroll-smooth">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.catKey;
              return (
                <button
                  key={cat.label}
                  onClick={() => setActiveCategory(cat.catKey)}
                  className={`flex flex-col items-center justify-between min-w-[76px] p-2.5 rounded-2xl border transition-all duration-300 active:scale-95 ${
                    isSelected
                      ? 'bg-gradient-to-b from-blue-600 to-sky-700 text-white border-blue-500 shadow-md shadow-blue-500/25 scale-105'
                      : 'bg-white text-slate-700 border-slate-200/90 hover:border-blue-300 shadow-xs'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center overflow-hidden mb-1.5 transition-transform ${
                      isSelected
                        ? 'bg-white/20 border border-white/30 ring-2 ring-cyan-300'
                        : 'bg-slate-50 border border-slate-200/80'
                    }`}
                  >
                    {cat.icon}
                  </div>
                  <span className="text-[10px] font-bold text-center leading-tight whitespace-nowrap">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Today's Offers Coupon Card */}
        <div className="bg-gradient-to-r from-blue-950 via-sky-900 to-blue-900 border border-sky-400/30 text-white rounded-2xl p-4 shadow-md flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center space-x-1.5 text-cyan-300 font-extrabold text-xs">
              <Tag className="w-3.5 h-3.5" />
              <span>Today's Special Offer</span>
            </div>
            <p className="text-xs font-black text-white">
              FLAT ₹50 OFF <span className="text-[10px] font-medium text-sky-200/80">On orders above ₹300</span>
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-cyan-400/40 px-3 py-1.5 rounded-xl text-center shadow-xs">
            <span className="text-[8px] text-cyan-200 font-extrabold block leading-none uppercase tracking-wider">COUPON</span>
            <span className="text-xs font-black text-white tracking-widest">AQUA50</span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-slate-800 tracking-wider uppercase">
              {activeCategory === 'All' ? 'Popular Products' : `${activeCategory} Products`}
            </h3>
            <span className="text-[11px] text-slate-500 font-bold bg-slate-200/60 px-2.5 py-0.5 rounded-full">
              {filteredProducts.length} Items
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => handleProductClick(product)}
                className="bg-white rounded-2xl border border-slate-200/80 p-3 shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between relative group cursor-pointer"
              >
                {/* Badge if available */}
                {product.badge && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 font-black text-[8px] tracking-wider uppercase z-10 border border-cyan-400/30 shadow-xs">
                    {product.badge}
                  </span>
                )}

                {/* Real Product Photo Container */}
                <div className="w-full aspect-square flex items-center justify-center my-1 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                  <ProductImage product={product} size="full" fitMode="cover" />
                </div>

                {/* Product Info */}
                <div className="space-y-1 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 font-bold bg-slate-100 px-2 py-0.5 rounded-md">
                      {product.packDetails}
                    </span>
                    <div className="flex items-center space-x-0.5 text-amber-500 text-[10px] font-extrabold">
                      <Star className="w-3 h-3 fill-amber-400 stroke-amber-400" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  <h4 className="text-xs font-black text-slate-900 leading-tight line-clamp-1 pt-0.5">
                    {product.name}
                  </h4>

                  <div className="flex items-center justify-between pt-1.5">
                    <div className="flex items-center space-x-1">
                      <span className="text-sm font-black text-blue-700">
                        ₹{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[10px] text-slate-400 line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                      <button
                        onClick={(e) => openPriceEditor(e, product)}
                        className="p-1 text-slate-400 hover:text-blue-600 bg-slate-100 hover:bg-blue-50 rounded-lg transition-colors ml-0.5"
                        title="Change Price (अपने हिसाब से रेट तय करें)"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product, 1);
                      }}
                      className="p-2 rounded-xl bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-600 hover:brightness-110 text-white shadow-md shadow-blue-500/20 active:scale-90 transition-all"
                      title="Add to Cart"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Plant Address & Direct Order Contact Card */}
        <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 rounded-3xl p-4 text-white border border-cyan-400/30 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-2xl bg-cyan-400/20 border border-cyan-300/30 flex items-center justify-center text-cyan-300">
                <Building className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[9px] text-cyan-300 font-black uppercase tracking-wider">
                  Plant Address & Booking
                </p>
                <p className="text-xs font-black text-white">Vill Paswara, Meerut</p>
              </div>
            </div>
            <span className="text-[9px] bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-black px-2.5 py-0.5 rounded-full tracking-wider uppercase">
              OPEN NOW
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-sky-800/50">
            <a
              href="tel:9759266650"
              className="bg-white/10 hover:bg-white/20 border border-white/15 p-2.5 rounded-2xl flex items-center space-x-2 transition-all active:scale-95"
            >
              <div className="w-7 h-7 rounded-xl bg-cyan-400/20 text-cyan-300 flex items-center justify-center shrink-0">
                <PhoneCall className="w-3.5 h-3.5" />
              </div>
              <div className="truncate">
                <p className="text-[9px] text-sky-200/70 font-bold">Call Line 1</p>
                <p className="text-xs font-black text-white tracking-tight">9759266650</p>
              </div>
            </a>

            <a
              href="tel:8532936526"
              className="bg-white/10 hover:bg-white/20 border border-white/15 p-2.5 rounded-2xl flex items-center space-x-2 transition-all active:scale-95"
            >
              <div className="w-7 h-7 rounded-xl bg-cyan-400/20 text-cyan-300 flex items-center justify-center shrink-0">
                <PhoneCall className="w-3.5 h-3.5" />
              </div>
              <div className="truncate">
                <p className="text-[9px] text-sky-200/70 font-bold">Call Line 2</p>
                <p className="text-xs font-black text-white tracking-tight">8532936526</p>
              </div>
            </a>
          </div>
        </div>

        {/* Certified Quality Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white rounded-2xl p-4 flex items-center space-x-3 border border-sky-700/40 shadow-sm">
          <CheckCircle2 className="w-7 h-7 text-cyan-300 shrink-0" />
          <div className="text-xs space-y-0.5">
            <p className="font-extrabold text-white">100% Certified Pure Water</p>
            <p className="text-[10px] text-sky-200/80 leading-tight">
              Rigourously tested for optimal mineral balance and zero impurities.
            </p>
          </div>
        </div>

      </div>

      {/* ==================== CUSTOM PRICE EDITOR MODAL ==================== */}
      {editingPriceProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-slate-200 space-y-4 relative">
            <button
              onClick={() => setEditingPriceProduct(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 border-b border-slate-100 pb-3">
              <div className="w-12 h-14 shrink-0 bg-sky-50 rounded-xl flex items-center justify-center p-1 border border-sky-100">
                <WaterBottle3D type={editingPriceProduct.imageType} size="sm" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  Set Custom Price
                </span>
                <h3 className="text-sm font-black text-slate-900 leading-tight mt-0.5">
                  {editingPriceProduct.name}
                </h3>
                <p className="text-[10px] text-slate-500 font-medium">
                  {editingPriceProduct.packDetails}
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveCustomPrice} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Your Custom Price (₹) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">₹</span>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-black text-slate-900 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    placeholder="Enter price"
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Original M.R.P. (₹) <span className="text-[10px] text-slate-400 font-normal">(Optional for strike-through)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">₹</span>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    value={newOriginalPrice}
                    onChange={(e) => setNewOriginalPrice(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    placeholder="e.g. 25"
                  />
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div className="pt-1">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Quick Presets
                </p>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {[10, 15, 20, 25, 30, 50, 60, 80].map((preset) => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setNewPrice(preset.toString())}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg border transition-all ${
                        newPrice === preset.toString()
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      ₹{preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setEditingPriceProduct(null)}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-black rounded-xl shadow-md shadow-blue-500/30 hover:opacity-95 transition-all flex items-center justify-center space-x-1"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Price</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
