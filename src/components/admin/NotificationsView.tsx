import React, { useState } from 'react';
import { Bell, Send, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NotificationsView: React.FC = () => {
  const { sendBroadcastNotification } = useApp();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState<'order' | 'offer' | 'announcement'>('offer');
  const [sentAlert, setSentAlert] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;
    sendBroadcastNotification(title, message, type);
    setTitle('');
    setMessage('');
    setSentAlert(true);
    setTimeout(() => setSentAlert(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      
      <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-wide">
              Broadcast Push Notification
            </h3>
            <p className="text-xs text-slate-400">
              Send real-time alerts & promotional offers to all customer devices
            </p>
          </div>
        </div>

        {sentAlert && (
          <div className="bg-emerald-500/20 border border-emerald-500/40 p-3 rounded-xl text-emerald-300 text-xs font-bold flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Broadcast notification successfully pushed to 320 customers!</span>
          </div>
        )}

        <form onSubmit={handleSend} className="space-y-4 text-xs">
          <div>
            <label className="text-slate-300 font-semibold block mb-1">Notification Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Summer Special 20% OFF! 🌊"
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none"
            >
              <option value="offer">Offer / Promotional Discount</option>
              <option value="order">Order Update Alert</option>
              <option value="announcement">Quality & Service Announcement</option>
            </select>
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Message Body</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write message details for the notification..."
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none h-28"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Send Push Notification Now</span>
          </button>
        </form>
      </div>

    </div>
  );
};
