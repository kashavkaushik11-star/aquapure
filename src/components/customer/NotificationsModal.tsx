import React from 'react';
import { ChevronLeft, Bell, CheckCircle2, Tag, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NotificationsModal: React.FC = () => {
  const { notifications, markNotificationAsRead, setCustomerScreen } = useApp();

  return (
    <div className="w-full h-full min-h-[680px] bg-slate-50 text-slate-800 flex flex-col justify-between overflow-x-hidden pb-12">
      
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <button
          onClick={() => setCustomerScreen('home')}
          className="p-2 rounded-full hover:bg-slate-100 text-slate-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
          Notifications
        </h3>

        <div className="w-8" />
      </div>

      <div className="p-4 space-y-3">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-400">
            <Bell className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <p className="text-xs">No notifications yet.</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                notif.read
                  ? 'bg-white border-slate-200/80 shadow-2xs'
                  : 'bg-sky-50/70 border-sky-300 shadow-xs ring-1 ring-sky-300/40'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    notif.type === 'order'
                      ? 'bg-blue-100 text-blue-700'
                      : notif.type === 'offer'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-cyan-100 text-cyan-700'
                  }`}
                >
                  {notif.type === 'order' ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : notif.type === 'offer' ? (
                    <Tag className="w-4 h-4" />
                  ) : (
                    <Info className="w-4 h-4" />
                  )}
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold text-slate-900 leading-tight">
                      {notif.title}
                    </h4>
                    <span className="text-[10px] text-slate-400">{notif.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
