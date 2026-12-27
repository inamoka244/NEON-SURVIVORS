import React from 'react';
import { RunSummary } from '../types/game';
import { WEAPONS } from '../game/constants';
import { Skull, Clock, Zap, Coins, Award, RotateCcw, Home } from 'lucide-react';

interface GameOverModalProps {
  summary: RunSummary;
  onRestart: () => void;
  onHome: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  summary,
  onRestart,
  onHome,
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const finalScore = Math.round(
    summary.kills * 100 +
    summary.timeSurvived * 15 +
    summary.damageDealt / 20 +
    summary.bossesDefeated * 2500 +
    (summary.victory ? 10000 : 0)
  );

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-slate-950/90 backdrop-blur-lg font-orbitron select-none overflow-y-auto">
      <div className="max-w-xl w-full bg-slate-900/95 border border-slate-700/80 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 my-auto">
        {/* Banner */}
        <div className="text-center">
          <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${
            summary.victory 
              ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300' 
              : 'bg-red-950/80 border-red-500 text-red-300'
          }`}>
            {summary.victory ? 'MISSION ACCOMPLISHED' : 'SIGNAL LOST // OPERATOR KIA'}
          </span>
          <h2 className={`text-3xl md:text-5xl font-black tracking-widest mt-2 ${
            summary.victory 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-300 neon-glow-cyan' 
              : 'text-red-500 neon-glow-pink'
          }`}>
            {summary.victory ? 'APEX SURVIVOR' : 'CYBER FLATLINE'}
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-mono mt-1">
            {summary.victory 
              ? 'All threat extraction parameters achieved successfully.' 
              : 'Subdermal nanites overwhelmed. Vital signs terminated.'}
          </p>
        </div>

        {/* Score Card */}
        <div className="bg-slate-950/80 border border-cyan-500/30 p-4 rounded-2xl flex items-center justify-between neon-box-cyan">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-amber-400" />
            <div>
              <div className="text-xs text-slate-400 font-mono uppercase">FINAL SCORE</div>
              <div className="text-2xl md:text-3xl font-black text-amber-300 tracking-wider">
                {finalScore.toLocaleString()}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-slate-400 font-mono uppercase">COINS SECURED</div>
            <div className="text-lg md:text-xl font-bold text-amber-400 flex items-center justify-end gap-1">
              <Coins className="w-4 h-4 text-amber-400" />
              <span>+{summary.coinsEarned}</span>
            </div>
          </div>
        </div>

        {/* Run Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-950/60 border border-slate-800 p-4 rounded-xl">
          <div className="flex flex-col items-center text-center p-2">
            <Clock className="w-5 h-5 text-cyan-400 mb-1" />
            <span className="text-[10px] text-slate-400 font-mono uppercase">SURVIVED</span>
            <span className="text-sm md:text-base font-bold text-slate-100">{formatTime(summary.timeSurvived)}</span>
          </div>

          <div className="flex flex-col items-center text-center p-2">
            <Skull className="w-5 h-5 text-pink-500 mb-1" />
            <span className="text-[10px] text-slate-400 font-mono uppercase">HOSTILES ELIMINATED</span>
            <span className="text-sm md:text-base font-bold text-slate-100">{summary.kills}</span>
          </div>

          <div className="flex flex-col items-center text-center p-2">
            <Zap className="w-5 h-5 text-purple-400 mb-1" />
            <span className="text-[10px] text-slate-400 font-mono uppercase">LEVEL REACHED</span>
            <span className="text-sm md:text-base font-bold text-slate-100">{summary.levelReached}</span>
          </div>

          <div className="flex flex-col items-center text-center p-2">
            <Award className="w-5 h-5 text-emerald-400 mb-1" />
            <span className="text-[10px] text-slate-400 font-mono uppercase">DAMAGE DEALT</span>
            <span className="text-sm md:text-base font-bold text-slate-100">{summary.damageDealt.toLocaleString()}</span>
          </div>
        </div>

        {/* Equipped Weapons */}
        <div className="flex flex-col gap-2">
          <span className="text-xs text-slate-400 font-mono uppercase">LOADOUT ARSENAL</span>
          <div className="flex flex-wrap gap-2">
            {summary.weapons.map(w => {
              const def = WEAPONS[w.id];
              return (
                <div
                  key={w.id}
                  className="bg-slate-950 border border-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-2"
                  style={{ borderColor: def.color }}
                >
                  <span className="text-xs font-bold" style={{ color: def.color }}>
                    {def.name}
                  </span>
                  <span className="text-[10px] font-mono bg-slate-800 text-slate-200 px-1.5 py-0.5 rounded">
                    Mk.{w.level}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          <button
            onClick={onRestart}
            className="py-3.5 px-5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-black rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2 active:scale-95"
          >
            <RotateCcw className="w-5 h-5 fill-current" />
            <span>REDEPLOY AGENT</span>
          </button>

          <button
            onClick={onHome}
            className="py-3.5 px-5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <Home className="w-5 h-5 text-cyan-400" />
            <span>RETURN TO HQ</span>
          </button>
        </div>
      </div>
    </div>
  );
};
