import React, { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Package,
  Truck,
  FileBarChart,
  Tag,
  Bell,
  Settings,
  LogOut,
  Droplet,
  Download,
  Calendar,
  Smartphone,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  ShieldAlert,
} from 'lucide-react';
import { useApp, AdminScreen } from '../../context/AppContext';

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { adminScreen, setAdminScreen, setAppMode, setIsPhoneFramed } = useApp();

  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('aquapure_admin_auth') === 'true';
  });

  const ADMIN_PASSWORD = '8791357168';

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('aquapure_admin_auth', 'true');
      setPasswordError('');
      setPasswordInput('');
    } else {
      setPasswordError('Galat Password! Kripya sahi password enter karein.');
    }
  };

  const handleLogoutAdmin = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('aquapure_admin_auth');
    setAppMode('customer');
  };

  const navItems: { id: AdminScreen; label: string; icon: any }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'delivery_boys', label: 'Delivery Boys', icon: Truck },
    { id: 'reports', label: 'Reports', icon: FileBarChart },
    { id: 'banners', label: 'Offers & Coupons', icon: Tag },
    { id: 'notifications', label: 'Push Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // If Admin Panel is locked by Password
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden font-sans">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 space-y-6">
          {/* Header & Logo */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Lock className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">Admin Panel Access</h2>
              <p className="text-xs text-slate-400 mt-1">
                Kripya Admin Panel kholne ke liye security password darj karein
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">
                Admin Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  placeholder="Enter admin password"
                  autoFocus
                  className="w-full pl-10 pr-10 py-3 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-sm tracking-widest placeholder:tracking-normal placeholder:font-sans placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {passwordError && (
                <div className="flex items-center space-x-1.5 text-xs text-rose-400 pt-1 font-medium">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-blue-600/30 transition-all"
            >
              Unlock Admin Panel
            </button>
          </form>

          {/* Back to Customer App */}
          <div className="pt-2 border-t border-slate-800 text-center">
            <button
              onClick={() => {
                setAppMode('customer');
                setIsPhoneFramed(true);
              }}
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Back to Customer App</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col lg:flex-row font-sans">
      
      {/* Sidebar Navigation matching reference screenshot */}
      <aside className="w-full lg:w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Logo */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Droplet className="w-6 h-6 fill-white" />
              </div>
              <div>
                <h1 className="text-base font-black tracking-tight text-white">Aquapure</h1>
                <p className="text-[10px] font-bold text-sky-400 tracking-wider uppercase">
                  ADMIN PANEL
                </p>
              </div>
            </div>
          </div>

          {/* Nav List */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = adminScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAdminScreen(item.id)}
                  className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={() => {
              setAppMode('customer');
              setIsPhoneFramed(true);
            }}
            className="w-full py-2.5 px-3 bg-sky-950 hover:bg-sky-900 text-cyan-300 rounded-xl font-bold text-xs border border-cyan-800/50 flex items-center justify-center space-x-2 transition-colors"
          >
            <Smartphone className="w-4 h-4 text-cyan-400" />
            <span>Switch to Customer App</span>
          </button>

          <button
            onClick={handleLogoutAdmin}
            className="w-full py-2 px-3 hover:bg-slate-900 text-slate-400 hover:text-rose-400 rounded-xl font-semibold text-xs flex items-center justify-center space-x-2 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-slate-900 overflow-y-auto">
        
        {/* Top Header Bar matching reference screenshot */}
        <header className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg font-black text-white capitalize">
              {adminScreen.replace('_', ' ')}
            </h2>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
              ● Live System Online
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            {/* Date Selector */}
            <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-slate-300">
              <Calendar className="w-3.5 h-3.5 text-sky-400" />
              <span>Today • 10 May 2026</span>
            </div>

            {/* Export Report Button */}
            <button
              onClick={() => alert('Exporting Aquapure Sales Report PDF/Excel...')}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl flex items-center space-x-1.5 shadow-md shadow-blue-600/20 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            {/* Admin Avatar Dropdown */}
            <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="hidden md:block text-left">
                <p className="font-bold text-slate-200 text-[11px] leading-tight">Admin</p>
                <p className="text-[9px] text-slate-400">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* View Content Body */}
        <div className="p-4 sm:p-6 space-y-6">{children}</div>
      </main>

    </div>
  );
};
