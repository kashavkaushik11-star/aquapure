import React, { useState } from 'react';
import { Droplet, Phone, Lock, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const LoginScreen: React.FC = () => {
  const { loginWithOTP } = useApp();
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [otp, setOtp] = useState('1234');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [error, setError] = useState('');

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) {
      setError('Please enter the 4-digit OTP sent to your phone');
      return;
    }
    loginWithOTP(`+91 ${phoneNumber}`, otp);
  };

  return (
    <div className="w-full h-full min-h-[680px] bg-gradient-to-b from-sky-900 via-blue-900 to-slate-900 text-slate-100 flex flex-col justify-between p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-sky-500/20 to-transparent blur-2xl pointer-events-none" />

      {/* Header Branding */}
      <div className="pt-6 text-center z-10 flex flex-col items-center">
        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-3 flex items-center justify-center shadow-lg mb-3">
          <Droplet className="w-10 h-10 text-cyan-300 fill-sky-400 stroke-sky-200" />
        </div>
        <h2 className="text-2xl font-black tracking-tight text-white">Aquapure</h2>
        <p className="text-[10px] font-extrabold tracking-widest text-cyan-300 uppercase mt-0.5">
          PURE • SAFE • REFRESHING
        </p>
      </div>

      {/* Form Container */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl z-10 my-auto">
        {step === 'phone' ? (
          <form onSubmit={handleSendOTP} className="space-y-5">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Mobile Login</h3>
              <p className="text-xs text-slate-300">
                Enter your mobile number to receive a 4-digit verification code.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-sky-200">Mobile Number</label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-sm font-bold text-sky-300 border-r border-white/20 pr-2">
                  +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-16 pr-10 py-3.5 bg-slate-950/40 border border-sky-400/30 rounded-xl text-white font-medium text-sm focus:outline-none focus:border-cyan-400 transition-colors placeholder:text-slate-500"
                  placeholder="Enter 10-digit number"
                  required
                />
                <Phone className="w-4 h-4 text-sky-400 absolute right-3 pointer-events-none" />
              </div>
            </div>

            {error && <p className="text-xs text-rose-300 font-medium">{error}</p>}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-bold text-sm shadow-lg shadow-sky-500/30 hover:opacity-95 transition-all flex items-center justify-center space-x-2"
            >
              <span>Get Verification OTP</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => loginWithOTP('+91 9876543210', '1234')}
                className="text-xs text-cyan-300 underline font-medium hover:text-white transition-colors"
              >
                Skip / Demo Quick Login
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white mb-1">Verify OTP</h3>
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="text-xs text-cyan-300 underline font-medium"
                >
                  Change Number
                </button>
              </div>
              <p className="text-xs text-slate-300">
                OTP sent to <span className="font-bold text-cyan-300">+91 {phoneNumber}</span>
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-sky-200">4-Digit Security Code</label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full text-center tracking-[0.5em] py-3.5 bg-slate-950/40 border border-sky-400/30 rounded-xl text-cyan-300 font-bold text-lg focus:outline-none focus:border-cyan-400 transition-colors placeholder:text-slate-600"
                  placeholder="• • • •"
                  required
                />
                <Lock className="w-4 h-4 text-sky-400 absolute right-3 pointer-events-none" />
              </div>
              <p className="text-[11px] text-slate-400 text-right">Demo OTP: 1234</p>
            </div>

            {error && <p className="text-xs text-rose-300 font-medium">{error}</p>}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-teal-500/30 hover:opacity-95 transition-all flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify & Continue</span>
            </button>
          </form>
        )}
      </div>

      {/* Footer info */}
      <div className="text-center text-[11px] text-sky-200/60 z-10 pb-2 flex items-center justify-center gap-1">
        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
        <span>Safe & Encrypted Authentication</span>
      </div>
    </div>
  );
};
