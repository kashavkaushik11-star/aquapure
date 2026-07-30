import React, { useEffect, useState } from 'react';
import { Droplet, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { WaterSplashEffect } from '../WaterSplashEffect';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [splashActive, setSplashActive] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashActive(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[680px] bg-gradient-to-b from-sky-900 via-blue-900 to-slate-950 text-white flex flex-col items-center justify-between p-8 overflow-hidden">
      <WaterSplashEffect active={splashActive} />

      {/* Aquatic Background Glow Circles */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

      <div />

      {/* Center 3D Drop Animation & Branding */}
      <div className="flex flex-col items-center text-center space-y-6 z-10 my-auto">
        <motion.div
          initial={{ scale: 0.2, opacity: 0, y: -40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative"
        >
          {/* Animated 3D Glass Water Drop Icon */}
          <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-sky-400/30 to-blue-600/40 backdrop-blur-xl border border-sky-300/40 p-5 shadow-2xl shadow-sky-500/40 flex items-center justify-center relative group">
            <div className="absolute inset-0 rounded-full bg-sky-400/20 animate-ping opacity-75" />
            
            <Droplet className="w-16 h-16 text-cyan-300 fill-sky-400 stroke-sky-200 drop-shadow-[0_0_15px_rgba(56,189,248,0.8)]" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-sky-200 to-cyan-300 drop-shadow-md">
            Aquapure
          </h1>
          <p className="text-xs font-bold tracking-[0.25em] text-cyan-300 uppercase opacity-90 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            PURE • SAFE • REFRESHING
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-xs text-sky-200/80 max-w-xs leading-relaxed"
        >
          Ultra-pure drinking water delivered with speed & pristine purity right to your doorstep.
        </motion.p>
      </div>

      {/* Bottom Continue Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="w-full max-w-xs z-10 pb-4"
      >
        <button
          onClick={onFinish}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-white font-bold text-sm tracking-wide shadow-xl shadow-sky-500/30 hover:shadow-sky-500/50 flex items-center justify-center space-x-2 transition-all group active:scale-95"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  );
};
