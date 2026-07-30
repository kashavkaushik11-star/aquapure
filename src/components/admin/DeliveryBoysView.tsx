import React, { useState } from 'react';
import { Truck, Plus, PhoneCall, Star, CheckCircle, Shield } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const DeliveryBoysView: React.FC = () => {
  const { deliveryBoys, addDeliveryBoy } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');

  const handleAddBoy = (e: React.FormEvent) => {
    e.preventDefault();
    addDeliveryBoy({
      name,
      phone: `+91 ${phone}`,
      status: 'Active',
      rating: 4.8,
      vehicleNumber: vehicleNumber || 'UP 15 XY 1010',
    });
    setName('');
    setPhone('');
    setVehicleNumber('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Delivery Fleet Management
          </h3>
          <p className="text-xs text-slate-400">
            Active drivers, vehicle numbers, order assignments & ratings
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add Delivery Partner</span>
        </button>
      </div>

      {/* Roster Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {deliveryBoys.map((boy) => (
          <div
            key={boy.id}
            className="bg-slate-950/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={
                    boy.photoUrl ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
                  }
                  alt={boy.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-500"
                />
                <div>
                  <h4 className="text-sm font-black text-white">{boy.name}</h4>
                  <p className="text-xs text-slate-400">{boy.phone}</p>
                </div>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                  boy.status === 'On Delivery'
                    ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}
              >
                {boy.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">
                  Vehicle
                </span>
                <span className="font-semibold text-slate-200">{boy.vehicleNumber}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">
                  Rating & Orders
                </span>
                <span className="font-semibold text-amber-400">
                  ⭐ {boy.rating} ({boy.completedOrdersCount} completed)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              {boy.activeOrderId && (
                <span className="text-[10px] text-cyan-400 font-bold">
                  Assigned Order: #{boy.activeOrderId}
                </span>
              )}
              <a
                href={`tel:${boy.phone}`}
                className="ml-auto px-3 py-1.5 bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/30 rounded-xl text-xs font-bold flex items-center space-x-1"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Partner</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleAddBoy}
            className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4 text-xs"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-white uppercase">Add Delivery Boy</h4>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none"
                  placeholder="e.g. Suresh Kumar"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Mobile Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none"
                  placeholder="9876543210"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Vehicle Plate Number</label>
                <input
                  type="text"
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none"
                  placeholder="UP 15 AB 1234"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-md"
            >
              Save Delivery Partner
            </button>
          </form>
        </div>
      )}

    </div>
  );
};
