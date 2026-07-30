import React, { useState } from 'react';
import {
  Package,
  MapPin,
  CreditCard,
  Repeat,
  Gift,
  Bell,
  HelpCircle,
  Info,
  ChevronRight,
  LogOut,
  User,
  Settings,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProfileScreen: React.FC = () => {
  const { user, setCustomerScreen, logout, orders } = useApp();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const menuItems = [
    {
      id: 'orders',
      title: 'My Orders',
      icon: Package,
      action: () => setCustomerScreen('order_tracking'),
      badge: `${orders.length} Orders`,
    },
    {
      id: 'addresses',
      title: 'My Addresses',
      icon: MapPin,
      action: () => setActiveModal('addresses'),
    },
    {
      id: 'payments',
      title: 'Payment Methods',
      icon: CreditCard,
      action: () => setActiveModal('payments'),
    },
    {
      id: 'subscriptions',
      title: 'Subscriptions',
      icon: Repeat,
      action: () => setActiveModal('subscriptions'),
      badge: 'Daily Water Supply',
    },
    {
      id: 'refer',
      title: 'Refer & Earn',
      icon: Gift,
      action: () => setActiveModal('refer'),
      badge: 'Earn ₹100',
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: Bell,
      action: () => setCustomerScreen('notifications'),
    },
    {
      id: 'support',
      title: 'Help & Support',
      icon: HelpCircle,
      action: () => setActiveModal('support'),
    },
    {
      id: 'about',
      title: 'About Us',
      icon: Info,
      action: () => setActiveModal('about'),
    },
  ];

  return (
    <div className="w-full h-full min-h-[680px] bg-slate-50 text-slate-800 flex flex-col justify-between overflow-x-hidden pb-24">
      
      {/* Header matching reference screenshot */}
      <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="w-8" />
        <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
          My Profile
        </h3>
        <button
          onClick={() => setActiveModal('settings')}
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Profile Card Header matching reference image */}
        <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-xl shadow-md border-2 border-white">
              <User className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-sm font-black text-slate-900">{user.name}</h3>
              <p className="text-xs text-slate-500 font-medium">{user.phone}</p>
              <p className="text-[10px] text-cyan-600 font-bold mt-0.5">
                Pristine Member • {user.totalOrders} Deliveries
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveModal('edit_profile')}
            className="px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs rounded-xl hover:bg-blue-100 transition-colors"
          >
            Edit Profile
          </button>
        </div>

        {/* Menu Items List matching reference screenshot */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={item.action}
                className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 transition-colors text-left"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">
                    {item.title}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  {item.badge && (
                    <span className="text-[10px] bg-cyan-100 text-cyan-800 font-extrabold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full py-3.5 bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs rounded-2xl flex items-center justify-center space-x-2 hover:bg-rose-100 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout Account</span>
        </button>

      </div>

      {/* Info Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold text-slate-900 uppercase">
                {activeModal.toUpperCase()}
              </h4>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeModal === 'about' && (
              <div className="space-y-2 text-xs text-slate-600">
                <p className="font-bold text-slate-900">Aquapure Mineral Waters</p>
                <p className="text-cyan-600 font-extrabold text-[10px] tracking-wider">PURE • SAFE • REFRESHING</p>
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <p className="font-semibold text-slate-800">Plant & Office Address:</p>
                  <p className="text-slate-600">Vill Paswara, Meerut, Uttar Pradesh</p>
                </div>
                <div className="p-2.5 bg-sky-50 border border-sky-200 rounded-xl space-y-1">
                  <p className="font-semibold text-blue-900">Contact Helplines:</p>
                  <p className="text-blue-700 font-bold">📞 9759266650</p>
                  <p className="text-blue-700 font-bold">📞 8532936526</p>
                </div>
              </div>
            )}

            {activeModal === 'support' && (
              <div className="space-y-3 text-xs text-slate-700">
                <p className="font-semibold text-slate-900">Aquapure Plant Direct Contact:</p>
                <div className="space-y-2">
                  <a
                    href="tel:9759266650"
                    className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    <div>
                      <p className="text-[10px] text-blue-800 font-bold uppercase">Helpline Line 1</p>
                      <p className="text-sm font-black text-blue-900">9759266650</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-600 text-white font-bold text-[10px] rounded-lg shadow-xs">
                      CALL NOW
                    </span>
                  </a>

                  <a
                    href="tel:8532936526"
                    className="flex items-center justify-between p-3 bg-sky-50 border border-sky-200 rounded-xl hover:bg-sky-100 transition-colors"
                  >
                    <div>
                      <p className="text-[10px] text-sky-800 font-bold uppercase">Helpline Line 2</p>
                      <p className="text-sm font-black text-sky-900">8532936526</p>
                    </div>
                    <span className="px-3 py-1 bg-sky-600 text-white font-bold text-[10px] rounded-lg shadow-xs">
                      CALL NOW
                    </span>
                  </a>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-[10px] text-slate-400 font-medium">
                    Plant Location: Vill Paswara, Meerut
                  </p>
                </div>
              </div>
            )}

            {activeModal === 'refer' && (
              <div className="space-y-2 text-xs text-slate-700 text-center py-2">
                <Gift className="w-10 h-10 text-cyan-500 mx-auto" />
                <p className="font-extrabold text-slate-900 text-sm">Refer Friends & Family</p>
                <p className="text-slate-500">
                  Share your referral code <span className="font-bold text-blue-600">AQUA-RAHUL</span> and earn ₹100 wallet credit on their first order!
                </p>
              </div>
            )}

            {activeModal !== 'about' && activeModal !== 'support' && activeModal !== 'refer' && (
              <p className="text-xs text-slate-500 py-2">
                Setting saved and configured for your Aquapure account.
              </p>
            )}

            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
