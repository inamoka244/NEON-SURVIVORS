import React, { useState } from 'react';
import { MetaUpgradeDef } from '../types/game';
import { storageManager } from '../services/storage';
import { soundManager } from '../services/audio';
import { X, Coins, Heart, Zap, Wind, Crosshair, Magnet, Shield, RefreshCw } from 'lucide-react';

interface ArmoryModalProps {
  onClose: () => void;
}

export const ArmoryModal: React.FC<ArmoryModalProps> = ({ onClose }) => {
  const [upgrades, setUpgrades] = useState<MetaUpgradeDef[]>(storageManager.getMetaUpgrades());
  const [coins, setCoins] = useState<number>(storageManager.getCoins());

  const handleUpgrade = (id: string) => {
    const success = storageManager.upgradeMeta(id);
    if (success) {
      soundManager.playCoinPickup();
      setUpgrades(storageManager.getMetaUpgrades());
      setCoins(storageManager.getCoins());
    }
  };

  const getIcon = (name: string) => {
    const props = { className: 'w-6 h-6 text-cyan-400' };
    switch (name) {
      case 'Heart': return <Heart {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Wind': return <Wind {...props} />;
      case 'Crosshair': return <Crosshair {...props} />;
      case 'Magnet': return <Magnet {...props} />;
      case 'Shield': return <Shield {...props} />;
      case 'Coins': return <Coins {...props} />;
      case 'RefreshCw': return <RefreshCw {...props} />;
      default: return <Zap {...props} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md font-orbitron select-none overflow-y-auto">
      <div className="max-w-4xl w-full bg-slate-900/95 border border-slate-700 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black tracking-widest text-cyan-400 neon-glow-cyan">
              CYBER ARMORY // WORKSHOP
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Acquire permanent cybernetic hardware upgrades for all future missions
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-slate-950 border border-amber-500/50 px-4 py-1.5 rounded-xl flex items-center gap-2 text-amber-400 shadow-md">
              <Coins className="w-5 h-5 text-amber-400" />
              <span className="text-lg font-bold">{coins}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Upgrades Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upgrades.map((u) => {
            const isMaxed = u.currentLevel >= u.maxLevel;
            const cost = Math.round(u.baseCost * Math.pow(u.costMultiplier, u.currentLevel));
            const canAfford = coins >= cost;

            return (
              <div
                key={u.id}
                className="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-3 bg-slate-900 border border-slate-700 rounded-xl">
                    {getIcon(u.icon)}
                  </div>
                  <div>
                    <div className="text-sm font-black text-slate-100">{u.name}</div>
                    <div className="text-xs text-slate-400 font-rajdhani font-semibold">{u.description}</div>

                    {/* Level Pips */}
                    <div className="flex items-center gap-1.5 mt-2">
                      {Array.from({ length: u.maxLevel }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-4 h-1.5 rounded-sm transition-colors ${
                            i < u.currentLevel ? 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'bg-slate-800'
                          }`}
                        />
                      ))}
                      <span className="text-[10px] text-slate-500 font-mono ml-1">
                        {u.currentLevel}/{u.maxLevel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Upgrade Button */}
                <div>
                  {isMaxed ? (
                    <span className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-bold text-slate-500 uppercase tracking-wider">
                      MAXED
                    </span>
                  ) : (
                    <button
                      onClick={() => handleUpgrade(u.id)}
                      disabled={!canAfford}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all active:scale-95 ${
                        canAfford
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                          : 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5" />
                      <span>{cost}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
