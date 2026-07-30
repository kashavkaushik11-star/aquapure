import React from 'react';
import { Wifi, Signal, Battery, Smartphone, Maximize2, Minimize2 } from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
  isFramed: boolean;
  onToggleFramed: () => void;
  activeScreenTitle?: string;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({
  children,
  isFramed,
  onToggleFramed,
  activeScreenTitle = 'Aquapure',
}) => {
  if (!isFramed) {
    return (
      <div className="w-full h-full min-h-[700px] bg-slate-950 text-slate-100 flex flex-col relative overflow-hidden">
        {/* Top Control Bar */}
        <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-2 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-sky-400">Aquapure Mobile Customer View</span>
            <span className="text-slate-500">•</span>
            <span>{activeScreenTitle}</span>
          </div>
          <button
            onClick={onToggleFramed}
            className="flex items-center space-x-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-sky-300 rounded-md transition-colors text-xs font-medium border border-slate-700"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Show Phone Frame</span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-2 sm:p-6 w-full max-w-md mx-auto">
      {/* Frame Control Switch */}
      <div className="w-full flex items-center justify-between mb-3 text-xs text-slate-400 px-1">
        <div className="flex items-center space-x-1.5">
          <Smartphone className="w-4 h-4 text-sky-400" />
          <span className="font-medium text-slate-200">Android 14 / Apple Quality Mockup</span>
        </div>
        <button
          onClick={onToggleFramed}
          className="flex items-center space-x-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md transition-colors text-xs border border-slate-700"
          title="Toggle Full Canvas View"
        >
          <Maximize2 className="w-3 h-3 text-sky-400" />
          <span>Full Width</span>
        </button>
      </div>

      {/* Realistic Smartphone Shell */}
      <div className="relative w-full max-w-[390px] h-[812px] bg-slate-900 rounded-[48px] p-3 shadow-2xl shadow-blue-900/40 border-[6px] border-slate-800 ring-1 ring-white/10 flex flex-col overflow-hidden">
        
        {/* Dynamic Island / Camera Hole */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-between px-3">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700" />
          <div className="w-1.5 h-1.5 rounded-full bg-blue-900/60" />
        </div>

        {/* Screen Bezel Wrapper */}
        <div className="w-full h-full bg-slate-50 rounded-[38px] overflow-hidden flex flex-col relative shadow-inner">
          
          {/* Mobile Status Bar */}
          <div className="h-10 bg-slate-900/10 backdrop-blur-md px-6 flex items-center justify-between text-[11px] font-semibold text-slate-800 pt-1 z-40 select-none">
            <span>9:41</span>
            <div className="flex items-center space-x-1.5 opacity-80">
              <Signal className="w-3.5 h-3.5 stroke-[2.5]" />
              <Wifi className="w-3.5 h-3.5 stroke-[2.5]" />
              <Battery className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>

          {/* Actual Screen Body */}
          <div className="flex-1 overflow-y-auto relative bg-slate-50 flex flex-col">
            {children}
          </div>

          {/* Android Bottom Home Bar */}
          <div className="h-5 bg-transparent flex items-center justify-center z-40 pb-1">
            <div className="w-32 h-1 bg-slate-400/60 rounded-full" />
          </div>

        </div>
      </div>
    </div>
  );
};
