/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AndroidFrame } from './components/AndroidFrame';

// Customer Screens
import { SplashScreen } from './components/customer/SplashScreen';
import { LoginScreen } from './components/customer/LoginScreen';
import { HomeScreen } from './components/customer/HomeScreen';
import { ProductDetailsScreen } from './components/customer/ProductDetailsScreen';
import { CartScreen } from './components/customer/CartScreen';
import { CheckoutScreen } from './components/customer/CheckoutScreen';
import { OrderTrackingScreen } from './components/customer/OrderTrackingScreen';
import { ProfileScreen } from './components/customer/ProfileScreen';
import { NotificationsModal } from './components/customer/NotificationsModal';
import { BottomNav } from './components/customer/BottomNav';

// Admin Views
import { AdminLayout } from './components/admin/AdminLayout';
import { DashboardView } from './components/admin/DashboardView';
import { OrdersView } from './components/admin/OrdersView';
import { ProductsView } from './components/admin/ProductsView';
import { DeliveryBoysView } from './components/admin/DeliveryBoysView';
import { CustomersView } from './components/admin/CustomersView';
import { BannersOffersView } from './components/admin/BannersOffersView';
import { NotificationsView } from './components/admin/NotificationsView';
import { ReportsView } from './components/admin/ReportsView';
import { SettingsView } from './components/admin/SettingsView';

import { Smartphone, LayoutDashboard, Sparkles, Droplet } from 'lucide-react';

const MainContainer: React.FC = () => {
  const {
    appMode,
    setAppMode,
    customerScreen,
    setCustomerScreen,
    adminScreen,
    isPhoneFramed,
    setIsPhoneFramed,
    isLoggedIn,
  } = useApp();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Top Application Switcher Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 z-50 text-xs">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full border border-blue-500/30">
            <Droplet className="w-4 h-4 fill-blue-400" />
            <span className="font-black text-white">Aquapure Suite</span>
          </div>
          <span className="hidden md:inline text-slate-500">•</span>
          <span className="hidden md:inline text-slate-400 font-medium">
            PURE • SAFE • REFRESHING
          </span>
        </div>

        {/* Mode Switcher Buttons */}
        <div className="flex items-center space-x-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setAppMode('customer')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              appMode === 'customer'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Customer App</span>
          </button>

          <button
            onClick={() => setAppMode('admin')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              appMode === 'admin'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Admin Panel</span>
          </button>
        </div>

        {/* Quick Customer Screen Shortcuts */}
        {appMode === 'customer' && (
          <div className="hidden lg:flex items-center space-x-1 text-[11px] text-slate-400">
            <span className="text-slate-500 font-medium mr-1">Shortcuts:</span>
            {[
              { id: 'splash', name: 'Splash' },
              { id: 'login', name: 'Login' },
              { id: 'home', name: 'Home' },
              { id: 'product_details', name: 'Details' },
              { id: 'cart', name: 'Cart' },
              { id: 'checkout', name: 'Checkout' },
              { id: 'order_tracking', name: 'Tracking' },
              { id: 'profile', name: 'Profile' },
            ].map((scr) => (
              <button
                key={scr.id}
                onClick={() => setCustomerScreen(scr.id as any)}
                className={`px-2 py-0.5 rounded-md transition-colors ${
                  customerScreen === scr.id
                    ? 'bg-sky-900 text-cyan-300 font-bold border border-cyan-700/50'
                    : 'hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {scr.name}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Body View */}
      {appMode === 'customer' ? (
        <div className="flex-1 flex items-center justify-center p-2 sm:p-4 bg-slate-900/90 overflow-y-auto">
          <AndroidFrame
            isFramed={isPhoneFramed}
            onToggleFramed={() => setIsPhoneFramed(!isPhoneFramed)}
            activeScreenTitle={customerScreen.toUpperCase().replace('_', ' ')}
          >
            {/* Screen Router */}
            {!isLoggedIn && customerScreen !== 'splash' ? (
              <LoginScreen />
            ) : (
              <>
                {customerScreen === 'splash' && (
                  <SplashScreen onFinish={() => setCustomerScreen('home')} />
                )}
                {customerScreen === 'login' && <LoginScreen />}
                {customerScreen === 'home' && (
                  <>
                    <HomeScreen />
                    <BottomNav />
                  </>
                )}
                {customerScreen === 'product_details' && <ProductDetailsScreen />}
                {customerScreen === 'cart' && <CartScreen />}
                {customerScreen === 'checkout' && <CheckoutScreen />}
                {customerScreen === 'order_tracking' && (
                  <>
                    <OrderTrackingScreen />
                    <BottomNav />
                  </>
                )}
                {customerScreen === 'profile' && (
                  <>
                    <ProfileScreen />
                    <BottomNav />
                  </>
                )}
                {customerScreen === 'notifications' && <NotificationsModal />}
              </>
            )}
          </AndroidFrame>
        </div>
      ) : (
        /* Admin Panel Mode */
        <AdminLayout>
          {adminScreen === 'dashboard' && <DashboardView />}
          {adminScreen === 'orders' && <OrdersView />}
          {adminScreen === 'products' && <ProductsView />}
          {adminScreen === 'delivery_boys' && <DeliveryBoysView />}
          {adminScreen === 'customers' && <CustomersView />}
          {adminScreen === 'banners' && <BannersOffersView />}
          {adminScreen === 'notifications' && <NotificationsView />}
          {adminScreen === 'reports' && <ReportsView />}
          {adminScreen === 'settings' && <SettingsView />}
        </AdminLayout>
      )}

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContainer />
    </AppProvider>
  );
}
