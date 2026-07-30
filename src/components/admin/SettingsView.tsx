import React, { useState } from 'react';
import { Settings, Save, CheckCircle2, Building, DollarSign } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [businessName, setBusinessName] = useState('Aquapure Mineral Waters');
  const [phone, setPhone] = useState('9759266650, 8532936526');
  const [address, setAddress] = useState('Vill Paswara, Meerut, Uttar Pradesh');
  const [deliveryFee, setDeliveryFee] = useState(20);
  const [freeDeliveryThreshold, setFreeDeliveryThreshold] = useState(200);
  const [savedAlert, setSavedAlert] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedAlert(true);
    setTimeout(() => setSavedAlert(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      
      <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-slate-900 border border-slate-700 text-cyan-400 flex items-center justify-center">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-wide">
              App Business Settings
            </h3>
            <p className="text-xs text-slate-400">
              Configure delivery rates, business details & operational parameters
            </p>
          </div>
        </div>

        {savedAlert && (
          <div className="bg-emerald-500/20 border border-emerald-500/40 p-3 rounded-xl text-emerald-300 text-xs font-bold flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Settings saved successfully!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="text-slate-300 font-semibold block mb-1">Brand Name</label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Helpline Phone Numbers</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Plant / Office Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Standard Delivery Fee (₹)</label>
              <input
                type="number"
                value={deliveryFee}
                onChange={(e) => setDeliveryFee(Number(e.target.value))}
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-slate-300 font-semibold block mb-1">Free Delivery Minimum Order (₹)</label>
              <input
                type="number"
                value={freeDeliveryThreshold}
                onChange={(e) => setFreeDeliveryThreshold(Number(e.target.value))}
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save App Settings</span>
          </button>
        </form>
      </div>

    </div>
  );
};
