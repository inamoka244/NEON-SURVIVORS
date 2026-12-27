import React from 'react';
import { Player, Enemy } from '../types/game';
import { WEAPONS } from '../game/constants';
import { Skull, Coins, Clock, Shield, Heart, Zap, Pause } from 'lucide-react';

interface HUDProps {
  player: Player;
  boss: Enemy | null;
  gameTime: number;
  onPause: () => void;
  onDash: () => void;
  onUltimate: () => void;
}

export const HUD: React.FC<HUDProps> = ({
  player,
  boss,
  gameTime,
  onPause,
  onDash,
  onUltimate,
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const xpPercent = Math.min(100, (player.xp / player.xpToNext) * 100);
  const hpPercent = Math.max(0, Math.min(100, (player.health / player.stats.maxHealth) * 100));
  const shieldPercent = Math.max(0, Math.min(100, (player.shield / player.stats.maxShield) * 100));
  const dashReady = player.dashCooldown <= 0;
  const dashPercent = dashReady ? 100 : Math.max(0, 100 - (player.dashCooldown / player.dashCooldownMax) * 100);
  const ultReady = player.ultCharge >= player.ultMaxCharge;
  const ultPercent = Math.min(100, (player.ultCharge / player.ultMaxCharge) * 100);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3 md:p-6 z-20 font-orbitron select-none">
      {/* Top Bar: XP Progress & Game Counters */}
      <div className="w-full flex flex-col items-center gap-2">
        {/* Top Header Row */}
        <div className="w-full flex items-center justify-between">
          {/* Level & Player Name */}
          <div className="flex items-center gap-3">
            <div className="bg-slate-900/80 border border-cyan-500/50 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-2 neon-box-cyan">
              <span className="text-xs text-cyan-400 font-semibold tracking-wider">LVL</span>
              <span className="text-lg font-black text-cyan-200">{player.level}</span>
            </div>
            {player.stats.revives > 0 && (
              <div className="bg-amber-950/80 border border-amber-500/60 px-2.5 py-1 rounded-lg text-xs text-amber-300 flex items-center gap-1.5">
                <span>⚡ REVIVES:</span>
                <span className="font-bold">{player.stats.revives}</span>
              </div>
            )}
          </div>

          {/* Time, Kills, Coins Counter */}
          <div className="flex items-center gap-3 md:gap-5 bg-slate-900/85 border border-slate-700/80 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg">
            <div className="flex items-center gap-1.5 text-slate-200">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span className="text-sm md:text-base font-bold tracking-wider">{formatTime(gameTime)}</span>
            </div>
            <div className="w-[1px] h-4 bg-slate-700" />
            <div className="flex items-center gap-1.5 text-slate-200">
              <Skull className="w-4 h-4 text-pink-500" />
              <span className="text-sm md:text-base font-bold">{player.kills}</span>
            </div>
            <div className="w-[1px] h-4 bg-slate-700" />
            <div className="flex items-center gap-1.5 text-amber-400">
              <Coins className="w-4 h-4 text-amber-400" />
              <span className="text-sm md:text-base font-bold">{player.coins}</span>
            </div>
          </div>

          {/* Pause Button */}
          <button
            onClick={onPause}
            className="pointer-events-auto bg-slate-900/80 hover:bg-slate-800 border border-slate-600 hover:border-cyan-400 text-slate-200 hover:text-cyan-300 p-2.5 rounded-xl transition-all shadow-md active:scale-95"
            title="Pause (Esc)"
          >
            <Pause className="w-5 h-5" />
          </button>
        </div>

        {/* Global XP Bar */}
        <div className="w-full max-w-2xl bg-slate-950/80 border border-cyan-500/30 rounded-full h-3.5 p-0.5 backdrop-blur-md shadow-lg overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-500 rounded-full transition-all duration-150 relative"
            style={{ width: `${xpPercent}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
          </div>
          <span className="absolute inset-0 flex items-center justify-center text-[10px] text-cyan-100/90 font-mono tracking-widest uppercase">
            XP {Math.round(player.xp)} / {player.xpToNext}
          </span>
        </div>

        {/* Boss Health Bar if Active */}
        {boss && (
          <div className="w-full max-w-xl mt-2 bg-slate-950/90 border border-red-500/80 rounded-xl p-2.5 backdrop-blur-md shadow-xl flex flex-col gap-1.5 animate-pulse">
            <div className="flex items-center justify-between text-xs">
              <span className="text-red-400 font-black tracking-widest flex items-center gap-1.5">
                <Skull className="w-4 h-4 text-red-500" /> {boss.name}
              </span>
              <span className="text-red-200 font-mono text-[11px]">
                {Math.max(0, Math.round(boss.health))} / {boss.maxHealth} HP
              </span>
            </div>
            <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-red-900/60">
              <div
                className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 transition-all duration-100"
                style={{ width: `${Math.max(0, (boss.health / boss.maxHealth) * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Area: Health, Shield, Weapons & Cooldowns */}
      <div className="w-full flex items-end justify-between gap-4">
        {/* Player Vital Bars */}
        <div className="flex flex-col gap-2 bg-slate-950/80 border border-slate-800/80 backdrop-blur-md p-3.5 rounded-2xl shadow-2xl min-w-[200px] md:min-w-[260px]">
          {/* Health Bar */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs text-rose-400">
              <span className="flex items-center gap-1 font-bold">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" /> HP
              </span>
              <span className="font-mono font-semibold">
                {Math.max(0, Math.round(player.health))} / {player.stats.maxHealth}
              </span>
            </div>
            <div className="w-full bg-slate-900 h-3.5 rounded-full overflow-hidden border border-rose-900/40">
              <div
                className="h-full bg-gradient-to-r from-rose-600 to-pink-500 transition-all duration-100"
                style={{ width: `${hpPercent}%` }}
              />
            </div>
          </div>

          {/* Shield Bar */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs text-sky-400">
              <span className="flex items-center gap-1 font-bold">
                <Shield className="w-3.5 h-3.5 text-sky-400 fill-sky-400/20" /> SHIELD
              </span>
              <span className="font-mono font-semibold">
                {Math.round(player.shield)} / {player.stats.maxShield}
              </span>
            </div>
            <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-sky-900/40">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-100"
                style={{ width: `${shieldPercent}%` }}
              />
            </div>
          </div>

          {/* Weapons Inventory Icons */}
          <div className="flex items-center gap-1.5 mt-1 pt-2 border-t border-slate-800">
            {player.weapons.map(w => {
              const def = WEAPONS[w.id];
              return (
                <div
                  key={w.id}
                  className="bg-slate-900 border border-slate-700 px-2 py-1 rounded-md flex items-center gap-1"
                  style={{ borderColor: def.color }}
                  title={`${def.name} Mk.${w.level}`}
                >
                  <span className="text-[10px] font-bold" style={{ color: def.color }}>
                    {def.name.split(' ')[0]}
                  </span>
                  <span className="text-[9px] font-mono text-slate-300 bg-slate-800 px-1 rounded">
                    M{w.level}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Gauges (Dash & Ult) */}
        <div className="flex items-center gap-3">
          {/* Dash Button / Cooldown */}
          <button
            onClick={onDash}
            disabled={!dashReady}
            className={`pointer-events-auto flex flex-col items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl border transition-all active:scale-95 ${
              dashReady
                ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                : 'bg-slate-900/80 border-slate-700 text-slate-500'
            }`}
          >
            <span className="text-xs font-black">DASH</span>
            <span className="text-[9px] text-cyan-400/80 font-mono mt-0.5">SPACE</span>
            {!dashReady && (
              <div className="w-8 bg-slate-800 h-1 rounded-full mt-1 overflow-hidden">
                <div className="bg-cyan-500 h-full" style={{ width: `${dashPercent}%` }} />
              </div>
            )}
          </button>

          {/* Ultimate Button / Cooldown */}
          <button
            onClick={onUltimate}
            disabled={!ultReady}
            className={`pointer-events-auto flex flex-col items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl border transition-all active:scale-95 ${
              ultReady
                ? 'bg-purple-950/90 border-purple-400 text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.6)] animate-pulse'
                : 'bg-slate-900/80 border-slate-700 text-slate-500'
            }`}
          >
            <Zap className={`w-5 h-5 ${ultReady ? 'text-amber-300' : 'text-slate-500'}`} />
            <span className="text-[11px] font-black tracking-wider mt-0.5">
              {ultReady ? 'READY' : `${Math.round(ultPercent)}%`}
            </span>
            <span className="text-[8px] text-purple-300/80 font-mono">KEY [E]</span>
          </button>
        </div>
      </div>
    </div>
  );
};
