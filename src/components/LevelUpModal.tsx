import React from 'react';
import { UpgradeOption, UpgradeRarity } from '../types/game';
import { Zap, Heart, Shield, Wind, Crosshair, Magnet, Layers, ChevronsRight, Flame, PlusCircle, Activity } from 'lucide-react';

interface LevelUpModalProps {
  options: UpgradeOption[];
  onSelect: (option: UpgradeOption) => void;
}

const RARITY_STYLES: Record<UpgradeRarity, { border: string; bg: string; text: string; glow: string; badge: string }> = {
  common: {
    border: 'border-cyan-500/60',
    bg: 'bg-cyan-950/20',
    text: 'text-cyan-400',
    glow: 'hover:shadow-[0_0_25px_rgba(6,182,212,0.4)]',
    badge: 'bg-cyan-900/60 text-cyan-300 border-cyan-500/50',
  },
  rare: {
    border: 'border-blue-500/60',
    bg: 'bg-blue-950/25',
    text: 'text-blue-400',
    glow: 'hover:shadow-[0_0_25px_rgba(59,130,246,0.45)]',
    badge: 'bg-blue-900/60 text-blue-300 border-blue-500/50',
  },
  epic: {
    border: 'border-purple-500/70',
    bg: 'bg-purple-950/30',
    text: 'text-purple-400',
    glow: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]',
    badge: 'bg-purple-900/60 text-purple-200 border-purple-500/60',
  },
  legendary: {
    border: 'border-amber-500/80',
    bg: 'bg-amber-950/30',
    text: 'text-amber-400',
    glow: 'hover:shadow-[0_0_35px_rgba(245,158,11,0.6)]',
    badge: 'bg-amber-900/70 text-amber-200 border-amber-500/70',
  },
};

export const LevelUpModal: React.FC<LevelUpModalProps> = ({ options, onSelect }) => {
  const getIcon = (name: string) => {
    const props = { className: 'w-8 h-8' };
    switch (name) {
      case 'Zap': return <Zap {...props} />;
      case 'Heart': return <Heart {...props} />;
      case 'Shield': return <Shield {...props} />;
      case 'Wind': return <Wind {...props} />;
      case 'Crosshair': return <Crosshair {...props} />;
      case 'Magnet': return <Magnet {...props} />;
      case 'Layers': return <Layers {...props} />;
      case 'ChevronsRight': return <ChevronsRight {...props} />;
      case 'Flame': return <Flame {...props} />;
      case 'PlusCircle': return <PlusCircle {...props} />;
      case 'Activity': return <Activity {...props} />;
      default: return <Zap {...props} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg select-none font-orbitron">
      {/* Title */}
      <div className="text-center mb-8 animate-bounce">
        <h2 className="text-2xl md:text-4xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 neon-glow-cyan">
          SYSTEM LEVEL UPGRADED
        </h2>
        <p className="text-xs md:text-sm text-slate-400 font-mono mt-1 tracking-wider uppercase">
          Select cybernetic enhancement protocol
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl w-full">
        {options.map((opt) => {
          const style = RARITY_STYLES[opt.rarity];
          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt)}
              className={`flex flex-col items-start text-left p-6 rounded-2xl border bg-slate-900/90 ${style.border} ${style.bg} ${style.glow} transition-all duration-200 transform hover:-translate-y-2 hover:scale-[1.02] active:scale-95 shadow-xl relative overflow-hidden group`}
            >
              {/* Scanline / Light Sweep */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

              {/* Rarity Tag */}
              <div className="flex items-center justify-between w-full mb-4">
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border ${style.badge}`}>
                  {opt.rarity}
                </span>
                <span className="text-[10px] text-slate-400 font-mono uppercase">
                  {opt.category.replace('_', ' ')}
                </span>
              </div>

              {/* Icon & Title */}
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-3 rounded-xl bg-slate-950 border ${style.border} ${style.text}`}>
                  {getIcon(opt.iconName)}
                </div>
                <h3 className="text-lg font-black text-slate-100 group-hover:text-cyan-300 transition-colors">
                  {opt.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs md:text-sm text-slate-300 font-rajdhani font-semibold leading-relaxed mt-2 flex-grow">
                {opt.description}
              </p>

              {/* Action Prompt */}
              <div className="mt-5 w-full pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span className="text-cyan-400 font-bold group-hover:underline">INSTALL PROTOCOL</span>
                <span>►</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
