import React, { useState, useEffect } from 'react';
import { ShieldAlert, PhoneCall, KeyRound, Eye, EyeOff, RotateCcw, Lock, Clock, Sparkles } from 'lucide-react';

// =========================================================================
// EXPIRY TIMER CONFIGURATION
// Currently set to 1 MINUTE 30 SECONDS (90 seconds) for your testing!
// To change to 12 Hours later, change 90 to (12 * 60 * 60)
// =========================================================================
const EXPIRY_DURATION_SECONDS = 43200; // Default 12 hours
const ADMIN_UNLOCK_PASSWORD = 'Keshav';

export const ExpiryGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [timeLeft, setTimeLeft] = useState<number>(() => {
    const savedStartTime = localStorage.getItem('aquapure_demo_start_time');
    const now = Date.now();
    if (!savedStartTime) {
      localStorage.setItem('aquapure_demo_start_time', now.toString());
      return EXPIRY_DURATION_SECONDS;
    }
    const elapsedSeconds = Math.floor((now - parseInt(savedStartTime, 10)) / 1000);
    const remaining = EXPIRY_DURATION_SECONDS - elapsedSeconds;
    return remaining > 0 ? remaining : 0;
  });

  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    if (isUnlocked) return;

    const timer = setInterval(() => {
      const savedStartTime = localStorage.getItem('aquapure_demo_start_time');
      if (!savedStartTime) return;
      
      const now = Date.now();
      const elapsedSeconds = Math.floor((now - parseInt(savedStartTime, 10)) / 1000);
      const remaining = EXPIRY_DURATION_SECONDS - elapsedSeconds;

      if (remaining <= 0) {
        setTimeLeft(0);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isUnlocked]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleResetTimer = () => {
    localStorage.setItem('aquapure_demo_start_time', Date.now().toString());
    setTimeLeft(EXPIRY_DURATION_SECONDS);
    setErrorMsg('');
    setPasswordInput('');
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim().toLowerCase() === ADMIN_UNLOCK_PASSWORD.toLowerCase()) {
      handleResetTimer();
    } else {
      setErrorMsg('Galat Password! Kripya sahi password enter karein.');
    }
  };

  const isExpired = timeLeft <= 0 && !isUnlocked;

  if (isExpired) {
    return (
      <div className="fixed inset-0 z-[9999] bg-slate-950 text-white flex items-center justify-center p-4 font-sans overflow-y-auto">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 space-y-6 my-auto">
          
          {/* Header Icon */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 text-white flex items-center justify-center shadow-lg shadow-rose-600/30 animate-pulse">
              <Lock className="w-8 h-8" />
            </div>
            
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-rose-400 bg-rose-950/80 px-2.5 py-1 rounded-full border border-rose-500/30">
                Demo Trial Expired
              </span>
              <h2 className="text-xl font-black text-white tracking-tight pt-1">
                Trial Period Samapt Ho Gaya Hai!
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Aapka demo trial time complete ho chuka hai. App ko aage use karne ya full version lene ke liye admin se contact karein.
              </p>
            </div>
          </div>

          {/* Time Expired Badge */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-center space-y-1">
            <div className="flex items-center justify-center space-x-1.5 text-xs text-slate-400 font-medium">
              <Clock className="w-4 h-4 text-rose-400" />
              <span>Trial Status:</span>
            </div>
            <div className="text-2xl font-mono font-black text-rose-400 tracking-widest">
              00:00 (EXPIRED)
            </div>
          </div>

          {/* Contact Admin Card */}
          <div className="space-y-2 bg-gradient-to-br from-slate-950 to-blue-950 border border-blue-900/50 p-4 rounded-2xl">
            <p className="text-[10px] font-black text-cyan-300 uppercase tracking-wider text-center">
              📞 Immediate Contact For License
            </p>
            <div className="pt-1">
              <a
                href="tel:8791357168"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-xl text-center text-sm font-bold flex items-center justify-center space-x-2 shadow-md transition-all active:scale-95"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Admin: 8791357168</span>
              </a>
            </div>
          </div>

          {/* Admin Password Reset Section */}
          <div className="border-t border-slate-800 pt-4 space-y-3">
            <p className="text-[11px] text-slate-400 font-bold text-center">
              🔑 Admin Reset Password:
            </p>
            
            <form onSubmit={handlePasswordSubmit} className="space-y-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Enter Password"
                  className="w-full pl-9 pr-10 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-xs placeholder:font-sans placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {errorMsg && (
                <div className="flex items-center space-x-1 text-xs text-rose-400 font-medium pt-0.5">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl border border-slate-700 transition-all"
                >
                  Reset Timer (1.30 min)
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    );
  }

  // Active Timer Banner (shows remaining time subtle badge on top so tester can see countdown!)
  return (
    <>
      {/* Live Timer Indicator Bar */}
      <div className="fixed top-2 right-2 z-[9990] bg-slate-950/95 border border-cyan-500/40 text-cyan-300 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold shadow-xl backdrop-blur-md flex items-center space-x-2 animate-pulse">
        <Clock className="w-3.5 h-3.5 text-cyan-400" />
        <span>Trial Time Left: {formatTime(timeLeft)}</span>
      </div>
      {children}
    </>
  );
};
