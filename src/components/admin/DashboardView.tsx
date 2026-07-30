import React from 'react';
import {
  TrendingUp,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Users,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Truck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MOCK_ADMIN_ANALYTICS } from '../../data/mockData';

export const DashboardView: React.FC = () => {
  const { orders, setAdminScreen, deliveryBoys, products } = useApp();

  const metrics = [
    {
      label: 'Total Orders',
      value: MOCK_ADMIN_ANALYTICS.totalOrders.toLocaleString(),
      change: '+12.5%',
      isPositive: true,
      color: 'from-blue-600/20 to-blue-900/10 border-blue-500/30 text-blue-400',
    },
    {
      label: "Today's Orders",
      value: MOCK_ADMIN_ANALYTICS.todaysOrders,
      change: '+8.3%',
      isPositive: true,
      color: 'from-sky-600/20 to-sky-900/10 border-sky-500/30 text-sky-400',
    },
    {
      label: 'Pending Orders',
      value: MOCK_ADMIN_ANALYTICS.pendingOrders,
      change: '-2.1%',
      isPositive: false,
      color: 'from-amber-600/20 to-amber-900/10 border-amber-500/30 text-amber-400',
    },
    {
      label: 'Delivered Orders',
      value: MOCK_ADMIN_ANALYTICS.deliveredOrders,
      change: '+15.8%',
      isPositive: true,
      color: 'from-emerald-600/20 to-emerald-900/10 border-emerald-500/30 text-emerald-400',
    },
    {
      label: "Today's Sales",
      value: `₹${MOCK_ADMIN_ANALYTICS.todaysSales.toLocaleString()}`,
      change: '+18.7%',
      isPositive: true,
      color: 'from-cyan-600/20 to-cyan-900/10 border-cyan-500/30 text-cyan-400',
    },
    {
      label: 'Total Customers',
      value: MOCK_ADMIN_ANALYTICS.totalCustomers,
      change: '+10.2%',
      isPositive: true,
      color: 'from-indigo-600/20 to-indigo-900/10 border-indigo-500/30 text-indigo-400',
    },
  ];

  // SVG Chart Points Calculation
  const weeklyData = MOCK_ADMIN_ANALYTICS.weeklyOrders;
  const maxVal = Math.max(...weeklyData.map((d) => d.count));
  const points = weeklyData
    .map((d, i) => {
      const x = (i / (weeklyData.length - 1)) * 360 + 20;
      const y = 140 - (d.count / maxVal) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  const lowStockProducts = products.filter((p) => p.stockCount < 200);

  return (
    <div className="space-y-6">
      
      {/* Metric Cards Grid matching reference screenshot */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {metrics.map((m, idx) => (
          <div
            key={idx}
            className={`bg-gradient-to-b ${m.color} border rounded-2xl p-3.5 shadow-sm space-y-2`}
          >
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              {m.label}
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-white">{m.value}</span>
              <span
                className={`text-[10px] font-bold flex items-center ${
                  m.isPositive ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {m.isPositive ? (
                  <ArrowUpRight className="w-3 h-3 stroke-[3]" />
                ) : (
                  <ArrowDownRight className="w-3 h-3 stroke-[3]" />
                )}
                {m.change}
              </span>
            </div>
            <p className="text-[9px] text-slate-500">vs yesterday</p>
          </div>
        ))}
      </div>

      {/* Middle Section: Orders Chart & Recent Orders & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Weekly Orders Overview Chart matching reference screenshot */}
        <div className="lg:col-span-2 bg-slate-950/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wide">
                Orders Overview (This Week)
              </h3>
              <p className="text-xs text-slate-400">Weekly sales & dispatch performance</p>
            </div>
            <span className="text-xs font-bold text-cyan-400 bg-cyan-950 px-3 py-1 rounded-full border border-cyan-800">
              Avg 24 Orders / Day
            </span>
          </div>

          {/* SVG Custom Smooth Line Chart */}
          <div className="relative w-full h-48 bg-slate-900/60 rounded-2xl p-2 border border-slate-800/80 flex flex-col justify-end">
            <svg viewBox="0 0 400 160" className="w-full h-full overflow-visible">
              {/* Horizontal Grid lines */}
              <line x1="10" y1="30" x2="390" y2="30" stroke="#334155" strokeDasharray="4 4" strokeWidth="1" />
              <line x1="10" y1="80" x2="390" y2="80" stroke="#334155" strokeDasharray="4 4" strokeWidth="1" />
              <line x1="10" y1="130" x2="390" y2="130" stroke="#334155" strokeDasharray="4 4" strokeWidth="1" />

              {/* Chart Line Path */}
              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
              />

              {/* Data Points */}
              {weeklyData.map((d, i) => {
                const x = (i / (weeklyData.length - 1)) * 360 + 20;
                const y = 140 - (d.count / maxVal) * 100;
                return (
                  <g key={i} className="group cursor-pointer">
                    <circle cx={x} cy={y} r="5" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
                    <text
                      x={x}
                      y={y - 10}
                      textAnchor="middle"
                      fill="#38bdf8"
                      fontSize="9"
                      fontWeight="bold"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      {d.count}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* X-Axis Day Labels */}
            <div className="flex justify-between px-4 pt-1 text-[10px] text-slate-400 font-bold border-t border-slate-800">
              {weeklyData.map((d) => (
                <span key={d.day}>{d.day}</span>
              ))}
            </div>
          </div>

          {/* Recent Orders Table matching reference screenshot */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-300 uppercase">Recent Orders</h4>
              <button
                onClick={() => setAdminScreen('orders')}
                className="text-xs font-bold text-blue-400 hover:underline"
              >
                View All
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                  <tr>
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 bg-slate-950/40 font-medium">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="p-3 font-bold text-blue-400">#{order.id}</td>
                      <td className="p-3 text-white">{order.customerName}</td>
                      <td className="p-3 text-slate-200 font-bold">₹{order.totalAmount}</td>
                      <td className="p-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                            order.status === 'Out for Delivery'
                              ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                              : order.status === 'Delivered'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="p-3 text-right text-slate-400 text-[11px]">
                        {order.createdAt.split(',')[1] || '10:30 AM'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Sidebar Widgets: Top Products & Quick Alerts matching reference screenshot */}
        <div className="space-y-6">
          
          {/* Top Products widget */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wide flex items-center justify-between">
              <span>Top Products</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </h3>

            <div className="space-y-3">
              {MOCK_ADMIN_ANALYTICS.topProducts.map((tp, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs space-x-2">
                  <div className="flex items-center space-x-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-blue-900/60 text-cyan-300 font-bold text-[10px] flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-slate-200 truncate">{tp.name}</span>
                  </div>
                  <span className="font-extrabold text-blue-400 text-xs shrink-0">
                    {tp.soldCount} Sold
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats Grid matching reference screenshot */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-950/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[10px] font-bold uppercase">Customers</span>
                <Users className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <p className="text-lg font-black text-white">{MOCK_ADMIN_ANALYTICS.totalCustomers}</p>
              <p className="text-[9px] text-emerald-400 font-bold">+10.2% Total Customers</p>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[10px] font-bold uppercase">Delivery Boys</span>
                <Truck className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <p className="text-lg font-black text-white">{deliveryBoys.length}</p>
              <p className="text-[9px] text-cyan-400 font-bold">Active On Duty</p>
            </div>

            <div className="bg-slate-950/80 border border-amber-900/50 p-3.5 rounded-2xl space-y-1">
              <div className="flex items-center justify-between text-amber-400">
                <span className="text-[10px] font-bold uppercase">Low Stock</span>
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <p className="text-lg font-black text-amber-300">{lowStockProducts.length}</p>
              <p className="text-[9px] text-amber-400 font-bold">Products to Restock</p>
            </div>

            <div className="bg-slate-950/80 border border-emerald-900/50 p-3.5 rounded-2xl space-y-1">
              <div className="flex items-center justify-between text-emerald-400">
                <span className="text-[10px] font-bold uppercase">Revenue</span>
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <p className="text-lg font-black text-emerald-300">₹{MOCK_ADMIN_ANALYTICS.todaysSales}</p>
              <p className="text-[9px] text-emerald-400 font-bold">Today's Revenue</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
