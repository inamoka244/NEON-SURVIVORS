import React, { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

interface BossWarningProps {
  bossName: string;
  onDismiss: () => void;
}

export const BossWarning: React.FC<BossWarningProps> = ({ bossName, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 3200);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="fixed inset-x-0 top-1/4 z-50 pointer-events-none flex flex-col items-center justify-center font-orbitron select-none animate-pulse">
      {/* Red alert bar */}
      <div className="w-full bg-red-950/90 border-y-2 border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.7)] py-4 px-6 flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-3 text-red-400 font-bold tracking-widest text-sm md:text-base uppercase mb-1">
          <AlertTriangle className="w-6 h-6 animate-bounce text-red-500" />
          <span>EMERGENCY THREAT PROTOCOL</span>
          <AlertTriangle className="w-6 h-6 animate-bounce text-red-500" />
        </div>
        <h2 className="text-2xl md:text-5xl font-black text-white tracking-widest text-shadow-red uppercase">
          {bossName}
        </h2>
        <p className="text-xs md:text-sm text-red-300 font-mono tracking-wider mt-1 uppercase">
          Eliminate high-priority hostile immediately!
        </p>
      </div>
    </div>
  );
};
