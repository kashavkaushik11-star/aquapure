import React from 'react';
import { Users, Phone, MapPin, Calendar, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CustomersView: React.FC = () => {
  const { customers } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex items-center justify-between bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Customer Directory
          </h3>
          <p className="text-xs text-slate-400">
            Registered users, total water deliveries & saved addresses
          </p>
        </div>

        <span className="text-xs font-bold text-cyan-400 bg-cyan-950 px-3 py-1.5 rounded-xl border border-cyan-800">
          Total Customers: {customers.length}
        </span>
      </div>

      {/* Customers List Table */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-400 text-[10px] uppercase font-bold tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Contact Info</th>
                <th className="p-4">Default Delivery Address</th>
                <th className="p-4">Deliveries</th>
                <th className="p-4 text-right">Total Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-950/40">
              {customers.map((cust) => (
                <tr key={cust.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="p-4 font-bold text-white">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                        {cust.name[0]}
                      </div>
                      <div>
                        <p className="text-white text-xs">{cust.name}</p>
                        <p className="text-[10px] text-slate-400">Joined {cust.joinedDate}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 text-slate-300">
                    <p className="font-semibold text-cyan-300">{cust.phone}</p>
                    <p className="text-[10px] text-slate-400">{cust.email}</p>
                  </td>

                  <td className="p-4 text-slate-400 max-w-xs text-[11px] leading-relaxed">
                    {cust.addresses[0]?.fullAddress || 'N/A'}
                  </td>

                  <td className="p-4">
                    <span className="px-2.5 py-1 bg-blue-900/60 text-cyan-300 font-extrabold text-[10px] rounded-full border border-cyan-800">
                      {cust.totalOrders} Orders
                    </span>
                  </td>

                  <td className="p-4 text-right font-black text-emerald-400 text-sm">
                    ₹{cust.totalSpent.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
