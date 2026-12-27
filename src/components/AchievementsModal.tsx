import React from 'react';
import { storageManager } from '../services/storage';
import { X, Trophy, Skull, Flame, Award, Clock, ShieldCheck, Coins, Cpu, Crosshair, Activity, CheckCircle2 } from 'lucide-react';

interface AchievementsModalProps {
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({ onClose }) => {
  const achievements = storageManager.getAchievements();

  const getIcon = (name: string) => {
    const props = { className: 'w-6 h-6' };
    switch (name) {
      case 'Skull': return <Skull {...props} />;
      case 'Flame': return <Flame {...props} />;
      case 'Award': return <Award {...props} />;
      case 'Trophy': return <Trophy {...props} />;
      case 'Clock': return <Clock {...props} />;
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'Coins': return <Coins {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'Crosshair': return <Crosshair {...props} />;
      case 'Activity': return <Activity {...props} />;
      default: return <Trophy {...props} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md font-orbitron select-none overflow-y-auto">
      <div className="max-w-4xl w-full bg-slate-900/95 border border-slate-700 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black tracking-widest text-cyan-400 neon-glow-cyan">
              ACHIEVEMENTS // COMMENDATIONS
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Complete combat milestones to earn bonus Cyber Coins
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-1">
          {achievements.map((ach) => {
            const pct = Math.min(100, (ach.progress / ach.maxProgress) * 100);

            return (
              <div
                key={ach.id}
                className={`p-4 rounded-2xl border flex items-center gap-4 transition-all ${
                  ach.unlocked
                    ? 'bg-cyan-950/20 border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                    : 'bg-slate-950/60 border-slate-800'
                }`}
              >
                <div className={`p-3 rounded-xl border ${
                  ach.unlocked 
                    ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300' 
                    : 'bg-slate-900 border-slate-700 text-slate-500'
                }`}>
                  {getIcon(ach.icon)}
                </div>

                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-black text-slate-100">{ach.title}</span>
                    {ach.unlocked ? (
                      <span className="flex items-center gap-1 text-[11px] text-cyan-400 font-bold">
                        <CheckCircle2 className="w-4 h-4" /> UNLOCKED
                      </span>
                    ) : (
                      <span className="text-[11px] text-amber-400 font-mono flex items-center gap-1">
                        <Coins className="w-3 h-3" /> +{ach.rewardCoins}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 font-rajdhani font-semibold leading-tight mb-2">
                    {ach.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all duration-300 ${
                        ach.unlocked ? 'bg-cyan-400' : 'bg-slate-600'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
