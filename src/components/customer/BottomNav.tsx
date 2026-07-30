import React from 'react';
import { Home, LayoutGrid, Package, ShoppingBag, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const { customerScreen, setCustomerScreen, cart } = useApp();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'home_categories', label: 'Categories', icon: LayoutGrid },
    { id: 'order_tracking', label: 'Orders', icon: Package },
    { id: 'cart', label: 'Cart', icon: ShoppingBag, badge: totalCartCount },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-slate-200/90 py-2 px-3 z-40 shadow-lg">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            customerScreen === item.id ||
            (item.id === 'home_categories' && customerScreen === 'home');

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'home_categories') {
                  setCustomerScreen('home');
                } else {
                  setCustomerScreen(item.id as any);
                }
              }}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all relative ${
                isActive
                  ? 'text-blue-600 font-extrabold scale-105'
                  : 'text-slate-400 hover:text-slate-600 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-blue-600 text-white font-extrabold text-[9px] w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
