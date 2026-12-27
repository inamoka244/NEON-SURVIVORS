import React from 'react';
import { GameMode, CharacterId, MapId } from '../types/game';
import { CHARACTERS, MAPS } from '../game/constants';
import { storageManager } from '../services/storage';
import { Play, Flame, ShieldAlert, Users, MapPin, Wrench, Trophy, Award, Settings, Coins } from 'lucide-react';

interface MainMenuProps {
  selectedCharacter: CharacterId;
  selectedMap: MapId;
  onStartGame: (mode: GameMode) => void;
  onOpenCharacters: () => void;
  onOpenMaps: () => void;
  onOpenArmory: () => void;
  onOpenAchievements: () => void;
  onOpenLeaderboard: () => void;
  onOpenSettings: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  selectedCharacter,
  selectedMap,
  onStartGame,
  onOpenCharacters,
  onOpenMaps,
  onOpenArmory,
  onOpenAchievements,
  onOpenLeaderboard,
  onOpenSettings,
}) => {
  const coins = storageManager.getCoins();
  const currentChar = CHARACTERS.find(c => c.id === selectedCharacter) || CHARACTERS[0];
  const currentMap = MAPS.find(m => m.id === selectedMap) || MAPS[0];

  return (
    <div className="fixed inset-0 z-40 flex flex-col justify-between p-6 md:p-10 font-orbitron select-none overflow-y-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 scanlines opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d40a_1px,transparent_1px),linear-gradient(to_bottom,#06b6d40a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Top Header Bar */}
      <div className="relative z-10 w-full flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs text-cyan-400 font-mono tracking-widest uppercase">
            SYSTEM ONLINE // V2.6 CYBERNETIC PROTOCOL
          </span>
        </div>

        {/* Currency & Settings */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenArmory}
            className="bg-slate-900/90 hover:bg-slate-800 border border-amber-500/50 px-4 py-2 rounded-xl flex items-center gap-2 text-amber-400 transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)] active:scale-95 cursor-pointer"
            title="Open Armory"
          >
            <Coins className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-bold tracking-wider">{coins}</span>
            <span className="text-[10px] text-amber-500/80 font-mono uppercase">+UPGRADE</span>
          </button>

          <button
            onClick={onOpenSettings}
            className="bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 p-2.5 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
            title="Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center Hero: Title & Game Modes */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center max-w-4xl mx-auto py-8">
        {/* Animated Cyber Logo */}
        <div className="mb-8">
          <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/40 bg-cyan-950/40 text-cyan-400 text-[11px] font-mono tracking-widest uppercase mb-3">
            TOP-DOWN CYBERPUNK SURVIVAL SHOOTER
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-300 to-cyan-600 neon-glow-cyan">
            NEON SURVIVORS
          </h1>
          <p className="text-xs md:text-base text-slate-400 font-rajdhani font-semibold tracking-wider mt-2 max-w-xl mx-auto">
            Battle endless robotic swarms, annihilate colossal cybernetic titans, and extract with illegal combat technologies.
          </p>
        </div>

        {/* Primary Play Modes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl mb-8">
          {/* Survival Mode */}
          <button
            onClick={() => onStartGame('survival')}
            className="p-5 bg-gradient-to-b from-cyan-950/80 to-slate-900/90 border-2 border-cyan-400/80 hover:border-cyan-300 rounded-2xl flex flex-col items-center text-center transition-all duration-200 transform hover:-translate-y-1.5 shadow-[0_0_25px_rgba(6,182,212,0.3)] active:scale-95 group cursor-pointer"
          >
            <div className="p-3 bg-cyan-500/20 rounded-xl mb-3 text-cyan-300 group-hover:scale-110 transition-transform">
              <Play className="w-7 h-7 fill-current" />
            </div>
            <h3 className="text-xl font-black text-cyan-200 mb-1">SURVIVAL</h3>
            <p className="text-xs text-slate-300 font-rajdhani font-semibold leading-tight">
              20-minute tactical endurance run with boss milestones.
            </p>
            <span className="mt-3 text-[10px] text-cyan-400 font-mono tracking-widest uppercase border border-cyan-500/40 px-2 py-0.5 rounded">
              STANDARD PROTOCOL
            </span>
          </button>

          {/* Endless Mode */}
          <button
            onClick={() => onStartGame('endless')}
            className="p-5 bg-gradient-to-b from-pink-950/80 to-slate-900/90 border-2 border-pink-500/80 hover:border-pink-400 rounded-2xl flex flex-col items-center text-center transition-all duration-200 transform hover:-translate-y-1.5 shadow-[0_0_25px_rgba(236,72,153,0.3)] active:scale-95 group cursor-pointer"
          >
            <div className="p-3 bg-pink-500/20 rounded-xl mb-3 text-pink-300 group-hover:scale-110 transition-transform">
              <Flame className="w-7 h-7 fill-current" />
            </div>
            <h3 className="text-xl font-black text-pink-200 mb-1">ENDLESS</h3>
            <p className="text-xs text-slate-300 font-rajdhani font-semibold leading-tight">
              Infinite scaling waves & relentless high-score frenzy.
            </p>
            <span className="mt-3 text-[10px] text-pink-400 font-mono tracking-widest uppercase border border-pink-500/40 px-2 py-0.5 rounded">
              INFINITE SCALING
            </span>
          </button>

          {/* Boss Rush Mode */}
          <button
            onClick={() => onStartGame('boss_rush')}
            className="p-5 bg-gradient-to-b from-purple-950/80 to-slate-900/90 border-2 border-purple-500/80 hover:border-purple-400 rounded-2xl flex flex-col items-center text-center transition-all duration-200 transform hover:-translate-y-1.5 shadow-[0_0_25px_rgba(168,85,247,0.3)] active:scale-95 group cursor-pointer"
          >
            <div className="p-3 bg-purple-500/20 rounded-xl mb-3 text-purple-300 group-hover:scale-110 transition-transform">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-black text-purple-200 mb-1">BOSS RUSH</h3>
            <p className="text-xs text-slate-300 font-rajdhani font-semibold leading-tight">
              Back-to-back mega titans with tactical upgrade drafts.
            </p>
            <span className="mt-3 text-[10px] text-purple-400 font-mono tracking-widest uppercase border border-purple-500/40 px-2 py-0.5 rounded">
              ELITE CHALLENGE
            </span>
          </button>
        </div>

        {/* Loadout Setup Preview Cards (Agent & Sector Dropdown) */}
        <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-xl">
          <button
            onClick={onOpenCharacters}
            className="flex-1 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 p-3 rounded-xl flex items-center justify-between gap-3 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 text-left">
              <Users className="w-5 h-5 text-cyan-400" />
              <div>
                <div className="text-[10px] text-slate-400 font-mono uppercase">ACTIVE AGENT</div>
                <div className="text-xs font-black text-slate-100 group-hover:text-cyan-300">
                  {currentChar.name} ({currentChar.title})
                </div>
              </div>
            </div>
            <span className="text-xs text-cyan-400 font-mono">CHANGE ►</span>
          </button>

          <button
            onClick={onOpenMaps}
            className="flex-1 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 p-3 rounded-xl flex items-center justify-between gap-3 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 text-left">
              <MapPin className="w-5 h-5 text-pink-400" />
              <div>
                <div className="text-[10px] text-slate-400 font-mono uppercase">DROP ZONE</div>
                <div className="text-xs font-black text-slate-100 group-hover:text-pink-300">
                  {currentMap.name}
                </div>
              </div>
            </div>
            <span className="text-xs text-pink-400 font-mono">CHANGE ►</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation Toolbar */}
      <div className="relative z-10 w-full flex items-center justify-center gap-2 md:gap-4 flex-wrap pt-4 border-t border-slate-800/80">
        <button
          onClick={onOpenArmory}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-400 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
        >
          <Wrench className="w-4 h-4 text-amber-400" />
          <span>ARMORY / SHOP</span>
        </button>

        <button
          onClick={onOpenCharacters}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
        >
          <Users className="w-4 h-4 text-cyan-400" />
          <span>OPERATORS</span>
        </button>

        <button
          onClick={onOpenMaps}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-pink-400 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
        >
          <MapPin className="w-4 h-4 text-pink-400" />
          <span>MAPS</span>
        </button>

        <button
          onClick={onOpenAchievements}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-purple-400 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
        >
          <Award className="w-4 h-4 text-purple-400" />
          <span>ACHIEVEMENTS</span>
        </button>

        <button
          onClick={onOpenLeaderboard}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-400 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
        >
          <Trophy className="w-4 h-4 text-emerald-400" />
          <span>LEADERBOARD</span>
        </button>
      </div>
    </div>
  );
};
