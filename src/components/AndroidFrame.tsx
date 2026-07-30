import React from 'react';

interface AndroidFrameProps {
  children: React.ReactNode;
  isFramed?: boolean;
  onToggleFramed?: () => void;
  activeScreenTitle?: string;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({ children }) => {
  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-900 flex flex-col relative overflow-x-hidden">
      {children}
    </div>
  );
};

