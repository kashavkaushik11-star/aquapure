import React, { useState } from 'react';
import { Tag, Plus, Check, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BannersOffersView: React.FC = () => {
  const { coupons, addCoupon } = useApp();
  const [code, setCode] = useState('');
  const [value, setValue] = useState(50);
  const [minOrder, setMinOrder] = useState(300);
  const [desc, setDesc] = useState('');

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    addCoupon({
      code: code.toUpperCase(),
      discountType: 'flat',
      discountValue: Number(value),
      minOrderValue: Number(minOrder),
      description: desc || `FLAT ₹${value} OFF on orders above ₹${minOrder}`,
      active: true,
    });
    setCode('');
    setDesc('');
  };

  return (
    <div className="space-y-6">
      
      {/* Banner & Coupon Header */}
      <div className="flex items-center justify-between bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Home Banners & Discount Coupons
          </h3>
          <p className="text-xs text-slate-400">
            Configure promotional offer cards and checkout promo codes
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Create Coupon Form */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wide flex items-center space-x-1.5">
            <Tag className="w-4 h-4 text-blue-400" />
            <span>Create New Promo Coupon</span>
          </h4>

          <form onSubmit={handleAddCoupon} className="space-y-3 text-xs">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Coupon Code</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. SUMMER2026"
                className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono uppercase focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Discount (₹)</label>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Min Order (₹)</label>
                <input
                  type="number"
                  value={minOrder}
                  onChange={(e) => setMinOrder(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-slate-300 font-semibold block mb-1">Description</label>
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="FLAT ₹50 OFF on orders above ₹300"
                className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md"
            >
              Add Active Coupon
            </button>
          </form>
        </div>

        {/* Existing Coupons List */}
        <div className="lg:col-span-2 bg-slate-950/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wide">
            Active Discount Coupons ({coupons.length})
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {coupons.map((c) => (
              <div
                key={c.code}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2 relative"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-cyan-400 tracking-wider font-mono bg-cyan-950 border border-cyan-800 px-3 py-1 rounded-xl">
                    {c.code}
                  </span>
                  <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </div>

                <p className="text-xs font-bold text-white pt-1">{c.description}</p>
                <p className="text-[10px] text-slate-400">
                  Min Order Value: ₹{c.minOrderValue}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
