import React, { useState } from 'react';
import {
  ShoppingBag,
  Search,
  CheckCircle,
  XCircle,
  Truck,
  UserCheck,
  ChevronDown,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OrderStatus } from '../../types';

export const OrdersView: React.FC = () => {
  const { orders, updateOrderStatus, deliveryBoys, assignDeliveryBoy } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBoyId, setSelectedBoyId] = useState<Record<string, string>>({});

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = filterStatus === 'All' || o.status === filterStatus;
    const matchesSearch =
      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerPhone.includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Order ID, Customer Name, Mobile..."
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          {['All', 'Order Confirmed', 'Packed', 'Out for Delivery', 'Delivered', 'Cancelled'].map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {status}
              </button>
            )
          )}
        </div>
      </div>

      {/* Orders List Table */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-400 text-[10px] uppercase font-bold tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Order Details</th>
                <th className="p-4">Customer Info</th>
                <th className="p-4">Items & Bill</th>
                <th className="p-4">Status & Partner</th>
                <th className="p-4 text-right">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-950/40">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    No orders matching criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-900/50 transition-colors">
                    {/* Order ID & Time */}
                    <td className="p-4 align-top space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-extrabold text-sm text-blue-400">
                          #{order.id}
                        </span>
                        <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md font-bold">
                          {order.paymentMethod}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">{order.createdAt}</p>
                      <p className="text-[11px] text-cyan-400 font-semibold">
                        {order.deliveryOption}
                      </p>
                    </td>

                    {/* Customer Info */}
                    <td className="p-4 align-top space-y-1 max-w-[220px]">
                      <p className="font-bold text-white text-xs">{order.customerName}</p>
                      <p className="text-[11px] text-slate-400">{order.customerPhone}</p>
                      <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">
                        {order.deliveryAddress}
                      </p>
                    </td>

                    {/* Items & Bill */}
                    <td className="p-4 align-top space-y-1">
                      <p className="font-bold text-cyan-300 text-xs">₹{order.totalAmount}</p>
                      <ul className="text-[10px] text-slate-300 space-y-0.5">
                        {order.items.map((item, i) => (
                          <li key={i}>
                            • {item.quantity}x {item.productName} ({item.packDetails})
                          </li>
                        ))}
                      </ul>
                    </td>

                    {/* Status & Delivery Partner */}
                    <td className="p-4 align-top space-y-2">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                          order.status === 'Out for Delivery'
                            ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                            : order.status === 'Delivered'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : order.status === 'Cancelled'
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {order.status}
                      </span>

                      {/* Delivery Boy Selection Dropdown */}
                      {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                        <div className="flex items-center space-x-1.5">
                          <select
                            value={
                              selectedBoyId[order.id] ||
                              order.deliveryPartnerId ||
                              deliveryBoys[0]?.id
                            }
                            onChange={(e) =>
                              setSelectedBoyId((prev) => ({
                                ...prev,
                                [order.id]: e.target.value,
                              }))
                            }
                            className="bg-slate-900 border border-slate-700 text-slate-200 text-[10px] rounded-lg px-2 py-1 focus:outline-none"
                          >
                            {deliveryBoys.map((db) => (
                              <option key={db.id} value={db.id}>
                                🛵 {db.name} ({db.status})
                              </option>
                            ))}
                          </select>

                          <button
                            onClick={() =>
                              assignDeliveryBoy(
                                order.id,
                                selectedBoyId[order.id] ||
                                  order.deliveryPartnerId ||
                                  deliveryBoys[0].id
                              )
                            }
                            className="p-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded-md text-[10px] font-bold"
                            title="Assign Delivery Partner"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </td>

                    {/* Quick Status Update Actions */}
                    <td className="p-4 align-top text-right space-y-1">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        {order.status === 'Order Confirmed' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'Packed')}
                            className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-[10px] font-bold"
                          >
                            Mark Packed
                          </button>
                        )}

                        {order.status === 'Packed' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'Out for Delivery')}
                            className="px-2.5 py-1 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-[10px] font-bold"
                          >
                            Out for Delivery
                          </button>
                        )}

                        {order.status === 'Out for Delivery' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'Delivered')}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-bold"
                          >
                            Mark Delivered
                          </button>
                        )}

                        {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                            className="px-2 py-1 bg-rose-950/80 text-rose-300 hover:bg-rose-900 border border-rose-800 rounded-lg text-[10px] font-bold"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
