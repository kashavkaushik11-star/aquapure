import React, { useState } from 'react';
import { FileBarChart, Download, FileSpreadsheet, Calendar } from 'lucide-react';
import { MOCK_ADMIN_ANALYTICS } from '../../data/mockData';

export const ReportsView: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'Daily' | 'Weekly' | 'Monthly'>('Weekly');

  const handleExport = (format: 'PDF' | 'Excel') => {
    alert(`Downloading Aquapure ${timeframe} Sales & Dispatch Report in .${format.toLowerCase()} format...`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Sales & Delivery Analytics Reports
          </h3>
          <p className="text-xs text-slate-400">
            Export daily, weekly & monthly financial breakdowns
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {['Daily', 'Weekly', 'Monthly'].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                timeframe === tf
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Export Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase">Export PDF Summary</h4>
              <p className="text-[11px] text-slate-400">Formatted printable sales invoice report</p>
            </div>
          </div>
          <button
            onClick={() => handleExport('PDF')}
            className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md"
          >
            Download PDF Report
          </button>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase">Export Excel Data</h4>
              <p className="text-[11px] text-slate-400">Raw order line items & customer metrics .xlsx</p>
            </div>
          </div>
          <button
            onClick={() => handleExport('Excel')}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md"
          >
            Download Excel Spreadsheet
          </button>
        </div>
      </div>

      {/* Revenue Breakdown Table */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-4">
        <h4 className="text-xs font-bold text-white uppercase tracking-wide">
          {timeframe} Revenue & Order Count Breakdown
        </h4>

        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-400 text-[10px] uppercase font-bold">
              <tr>
                <th className="p-3">Period Day</th>
                <th className="p-3">Order Count</th>
                <th className="p-3">Dispatched Jars / Bottles</th>
                <th className="p-3 text-right">Revenue (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-200">
              {MOCK_ADMIN_ANALYTICS.weeklyOrders.map((row) => (
                <tr key={row.day} className="hover:bg-slate-900/50">
                  <td className="p-3 font-bold text-white">{row.day}</td>
                  <td className="p-3 text-cyan-400 font-bold">{row.count} Orders</td>
                  <td className="p-3 text-slate-400">{row.count * 8} Units</td>
                  <td className="p-3 text-right font-black text-emerald-400">
                    ₹{row.sales.toLocaleString()}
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
