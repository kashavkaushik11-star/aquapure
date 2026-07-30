import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  CheckCircle2,
  PhoneCall,
  Clock,
  Navigation,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OrderTrackingScreen: React.FC = () => {
  const { orders, activeTrackingOrderId, setCustomerScreen, deliveryBoys } = useApp();

  const currentOrder =
    orders.find((o) => o.id === activeTrackingOrderId) || orders[0];

  const deliveryBoy =
    deliveryBoys.find((d) => d.id === currentOrder?.deliveryPartnerId) ||
    deliveryBoys[0];

  // Moving bike marker animation state
  const [bikePos, setBikePos] = useState(30);

  useEffect(() => {
    const interval = setInterval(() => {
      setBikePos((prev) => (prev >= 80 ? 30 : prev + 2));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!currentOrder) {
    return (
      <div className="p-6 text-center text-slate-500">
        <p>No active order found.</p>
        <button
          onClick={() => setCustomerScreen('home')}
          className="mt-3 px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const steps = [
    { title: 'Order Confirmed', time: '10 May, 09:30 AM', done: true },
    { title: 'Packed', time: '10 May, 09:45 AM', done: true },
    {
      title: 'Out for Delivery',
      time: '10 May, 10:30 AM',
      done: currentOrder.status === 'Out for Delivery' || currentOrder.status === 'Delivered',
      current: currentOrder.status === 'Out for Delivery',
    },
    {
      title: 'Delivered',
      time: currentOrder.status === 'Delivered' ? '10 May, 10:55 AM' : 'Yet to be delivered',
      done: currentOrder.status === 'Delivered',
    },
  ];

  return (
    <div className="w-full h-full min-h-[680px] bg-slate-50 text-slate-800 flex flex-col justify-between overflow-x-hidden pb-8">
      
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
            Order Tracking
          </h3>
          <p className="text-[10px] text-slate-500 font-medium">
            Order ID: {currentOrder.id}
          </p>
        </div>

        <button
          onClick={() => setCustomerScreen('home')}
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600"
          title="Refresh"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Status Pill Header matching reference image */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Current Status</p>
            <p className="text-sm font-black text-slate-900">{currentOrder.status}</p>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase ${
              currentOrder.status === 'Out for Delivery'
                ? 'bg-sky-100 text-sky-800 border border-sky-300'
                : currentOrder.status === 'Delivered'
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-amber-100 text-amber-800 border border-amber-300'
            }`}
          >
            {currentOrder.status}
          </span>
        </div>

        {/* Timeline Stepper matching reference screenshot */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-4">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
            Delivery Timeline
          </span>

          <div className="relative pl-6 space-y-5 border-l-2 border-slate-200">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex items-start justify-between">
                {/* Stepper Bullet Circle */}
                <div
                  className={`absolute -left-[31px] top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs ${
                    step.done
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'bg-white border-slate-300 text-slate-400'
                  }`}
                >
                  {step.done ? (
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-300" />
                  )}
                </div>

                <div>
                  <p
                    className={`text-xs font-extrabold leading-tight ${
                      step.done ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{step.time}</p>
                </div>

                {step.current && (
                  <span className="text-[9px] bg-blue-100 text-blue-800 font-extrabold px-2 py-0.5 rounded-full animate-pulse">
                    IN PROGRESS
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Partner Details Card matching reference image */}
        {deliveryBoy && (
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src={
                  deliveryBoy.photoUrl ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
                }
                alt={deliveryBoy.name}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border-2 border-blue-500 shadow-xs"
              />
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">
                  Your Delivery Partner
                </p>
                <p className="text-xs font-black text-slate-900">{deliveryBoy.name}</p>
                <p className="text-[10px] text-slate-500 font-medium">
                  {deliveryBoy.vehicleNumber} • ⭐ {deliveryBoy.rating}
                </p>
              </div>
            </div>

            <a
              href={`tel:${deliveryBoy.phone}`}
              className="p-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md active:scale-95 transition-all"
              title="Call Delivery Partner"
            >
              <PhoneCall className="w-4 h-4" />
            </a>
          </div>
        )}

        {/* Live Map Route Canvas Tracking matching reference screenshot */}
        <div className="relative bg-sky-900 rounded-3xl p-4 overflow-hidden border border-sky-400/30 shadow-lg min-h-[220px] flex flex-col justify-between">
          <div className="flex items-center justify-between text-white z-10">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-cyan-300">
              <Navigation className="w-4 h-4 text-cyan-400 animate-spin" />
              <span>Live Delivery GPS</span>
            </div>
            <span className="text-[10px] bg-cyan-400/20 text-cyan-200 border border-cyan-400/40 px-2 py-0.5 rounded-full font-bold">
              2.3 Km away from you
            </span>
          </div>

          {/* Canvas Map Simulation */}
          <div className="relative w-full h-32 bg-slate-800/80 rounded-2xl overflow-hidden my-2 border border-sky-300/20">
            {/* Map lines */}
            <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:12px_12px] opacity-20" />
            
            {/* Route Path Line */}
            <svg className="absolute inset-0 w-full h-full">
              <path
                d="M 30 90 Q 120 20, 220 80 Q 280 110, 340 40"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="4"
                strokeDasharray="6 4"
                className="animate-pulse"
              />
            </svg>

            {/* Destination Pin */}
            <div className="absolute top-8 right-8 flex flex-col items-center">
              <span className="text-[9px] bg-slate-900 text-white font-bold px-1.5 py-0.5 rounded shadow-xs mb-0.5">
                Home
              </span>
              <div className="w-4 h-4 rounded-full bg-emerald-500 border-2 border-white animate-ping" />
            </div>

            {/* Moving Delivery Partner Bike Marker */}
            <div
              className="absolute top-12 transition-all duration-700 ease-out flex flex-col items-center"
              style={{ left: `${bikePos}%` }}
            >
              <div className="bg-blue-600 text-white p-1.5 rounded-full shadow-lg border border-white">
                🛵
              </div>
              <span className="text-[8px] bg-blue-900 text-cyan-300 font-extrabold px-1 rounded mt-0.5 whitespace-nowrap">
                Amit Kumar
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sky-200 text-xs font-semibold z-10">
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-cyan-300" />
              <span>Est. Delivery: 20-25 Mins</span>
            </span>
            <span className="text-cyan-300 font-bold">Doorstep Drop</span>
          </div>
        </div>

      </div>
    </div>
  );
};
