import React from 'react';
import { CharacterId, CharacterDef } from '../types/game';
import { CHARACTERS, WEAPONS } from '../game/constants';
import { storageManager } from '../services/storage';
import { X, Lock, CheckCircle2, Zap, Shield, Sparkles } from 'lucide-react';

interface CharacterSelectModalProps {
  selectedCharacter: CharacterId;
  onSelectCharacter: (charId: CharacterId) => void;
  onClose: () => void;
}

export const CharacterSelectModal: React.FC<CharacterSelectModalProps> = ({
  selectedCharacter,
  onSelectCharacter,
  onClose,
}) => {
  const unlockedCharacters = storageManager.getUnlockedCharacters();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md font-orbitron select-none overflow-y-auto">
      <div className="max-w-5xl w-full bg-slate-900/95 border border-slate-700 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black tracking-widest text-cyan-400 neon-glow-cyan">
              OPERATOR ROSTER
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Select your cybernetically augmented combat operative
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Characters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHARACTERS.map((char: CharacterDef) => {
            const isUnlocked = unlockedCharacters.includes(char.id);
            const isSelected = selectedCharacter === char.id;
            const startingWeaponDef = WEAPONS[char.startingWeapon];

            return (
              <div
                key={char.id}
                onClick={() => {
                  if (isUnlocked) onSelectCharacter(char.id);
                }}
                className={`flex flex-col justify-between p-5 rounded-2xl border transition-all duration-200 relative overflow-hidden ${
                  !isUnlocked
                    ? 'bg-slate-950/40 border-slate-800 opacity-60 cursor-not-allowed'
                    : isSelected
                    ? 'bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.35)] cursor-pointer'
                    : 'bg-slate-900/80 border-slate-700/80 hover:border-slate-500 cursor-pointer hover:scale-[1.01]'
                }`}
              >
                <div>
                  {/* Status & Title */}
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border"
                      style={{ color: char.primaryColor, borderColor: char.primaryColor }}
                    >
                      {char.title}
                    </span>
                    {isSelected ? (
                      <span className="flex items-center gap-1 text-[11px] text-cyan-400 font-bold">
                        <CheckCircle2 className="w-4 h-4" /> DEPLOYED
                      </span>
                    ) : !isUnlocked ? (
                      <span className="flex items-center gap-1 text-[11px] text-red-400 font-bold">
                        <Lock className="w-4 h-4" /> CLASSIFIED
                      </span>
                    ) : null}
                  </div>

                  {/* Agent Name */}
                  <h3 className="text-2xl font-black text-slate-100 tracking-wide mb-1" style={{ color: isSelected ? char.primaryColor : undefined }}>
                    {char.name}
                  </h3>

                  {/* Lore */}
                  <p className="text-xs text-slate-400 font-rajdhani leading-relaxed mb-4 italic">
                    "{char.lore}"
                  </p>

                  {/* Weapon & Passive */}
                  <div className="space-y-2 text-xs font-rajdhani">
                    <div className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-lg">
                      <div className="text-[10px] text-slate-400 font-mono uppercase mb-0.5 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-cyan-400" /> STARTING WEAPON
                      </div>
                      <div className="font-bold text-slate-100" style={{ color: startingWeaponDef.color }}>
                        {startingWeaponDef.name} ({startingWeaponDef.category})
                      </div>
                    </div>

                    <div className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-lg">
                      <div className="text-[10px] text-slate-400 font-mono uppercase mb-0.5 flex items-center gap-1">
                        <Shield className="w-3 h-3 text-amber-400" /> CYBER PASSIVE
                      </div>
                      <div className="font-semibold text-slate-200">
                        {char.passiveDescription}
                      </div>
                    </div>

                    <div className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-lg">
                      <div className="text-[10px] text-slate-400 font-mono uppercase mb-0.5 flex items-center gap-1">
                        <Zap className="w-3 h-3 text-purple-400" /> ULTIMATE: {char.ultName}
                      </div>
                      <div className="text-[11px] text-slate-300">
                        {char.ultDescription}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer or Unlock Note */}
                <div className="mt-4 pt-3 border-t border-slate-800/80">
                  {!isUnlocked ? (
                    <div className="text-[11px] text-red-400 font-mono flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      <span>{char.unlockRequirement}</span>
                    </div>
                  ) : (
                    <button
                      className={`w-full py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                      }`}
                    >
                      {isSelected ? 'OPERATIVE ASSIGNED' : 'SELECT AGENT'}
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
