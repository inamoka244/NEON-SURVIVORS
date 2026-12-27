import React from 'react';
import { Player } from '../types/game';
import { Play, RotateCcw, Home, Settings, Skull, Clock, Zap, Coins } from 'lucide-react';

interface PauseMenuProps {
  player: Player;
  gameTime: number;
  onResume: () => void;
  onRestart: () => void;
  onOpenSettings: () => void;
  onQuit: () => void;
}

export const PauseMenu: React.FC<PauseMenuProps> = ({
  player,
  gameTime,
  onResume,
  onRestart,
  onOpenSettings,
  onQuit,
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md font-orbitron select-none">
      <div className="max-w-md w-full bg-slate-900/90 border border-slate-700/80 rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 relative">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-widest text-cyan-400 neon-glow-cyan">
            MISSION PAUSED
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1 tracking-wider uppercase">
            Tactical simulation on hold
          </p>
        </div>

        {/* Current Run Statistics */}
        <div className="grid grid-cols-2 gap-3 bg-slate-950/70 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-cyan-400" />
            <div>
              <div className="text-[10px] text-slate-400 font-mono">TIME</div>
              <div className="text-sm font-bold text-slate-100">{formatTime(gameTime)}</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Skull className="w-4 h-4 text-pink-500" />
            <div>
              <div className="text-[10px] text-slate-400 font-mono">KILLS</div>
              <div className="text-sm font-bold text-slate-100">{player.kills}</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-purple-400" />
            <div>
              <div className="text-[10px] text-slate-400 font-mono">LEVEL</div>
              <div className="text-sm font-bold text-slate-100">{player.level}</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Coins className="w-4 h-4 text-amber-400" />
            <div>
              <div className="text-[10px] text-slate-400 font-mono">COINS</div>
              <div className="text-sm font-bold text-slate-100">{player.coins}</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={onResume}
            className="w-full py-3.5 px-5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2 active:scale-95"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>RESUME MISSION</span>
          </button>

          <button
            onClick={onOpenSettings}
            className="w-full py-3 px-5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <Settings className="w-4 h-4 text-cyan-400" />
            <span>AUDIO & SETTINGS</span>
          </button>

          <button
            onClick={onRestart}
            className="w-full py-3 px-5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <RotateCcw className="w-4 h-4 text-pink-400" />
            <span>RESTART RUN</span>
          </button>

          <button
            onClick={onQuit}
            className="w-full py-3 px-5 bg-red-950/40 hover:bg-red-900/60 border border-red-800/60 text-red-300 font-bold rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <Home className="w-4 h-4 text-red-400" />
            <span>ABORT TO MENU</span>
          </button>
        </div>
      </div>
    </div>
  );
};
