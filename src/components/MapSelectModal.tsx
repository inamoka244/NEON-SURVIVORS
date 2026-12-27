import React from 'react';
import { MapId, MapData } from '../types/game';
import { MAPS } from '../game/constants';
import { storageManager } from '../services/storage';
import { X, Lock, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';

interface MapSelectModalProps {
  selectedMap: MapId;
  onSelectMap: (mapId: MapId) => void;
  onClose: () => void;
}

export const MapSelectModal: React.FC<MapSelectModalProps> = ({
  selectedMap,
  onSelectMap,
  onClose,
}) => {
  const unlockedMaps = storageManager.getUnlockedMaps();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md font-orbitron select-none overflow-y-auto">
      <div className="max-w-4xl w-full bg-slate-900/95 border border-slate-700 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black tracking-widest text-cyan-400 neon-glow-cyan">
              SECTOR SELECTION
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Choose your combat drop zone and hazard profile
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Maps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MAPS.map((map: MapData) => {
            const isUnlocked = unlockedMaps.includes(map.id);
            const isSelected = selectedMap === map.id;

            return (
              <div
                key={map.id}
                onClick={() => {
                  if (isUnlocked) onSelectMap(map.id);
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
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border"
                      style={{ color: map.themeColor, borderColor: map.themeColor }}
                    >
                      DIFF x{map.difficultyModifier.toFixed(1)}
                    </span>
                    {isSelected ? (
                      <span className="flex items-center gap-1 text-[11px] text-cyan-400 font-bold">
                        <CheckCircle2 className="w-4 h-4" /> ACTIVE
                      </span>
                    ) : !isUnlocked ? (
                      <span className="flex items-center gap-1 text-[11px] text-red-400 font-bold">
                        <Lock className="w-4 h-4" /> LOCKED
                      </span>
                    ) : null}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-lg font-black text-slate-100 tracking-wide" style={{ color: isSelected ? map.themeColor : undefined }}>
                    {map.name}
                  </h3>
                  <div className="text-[11px] text-slate-400 font-mono mb-2">{map.subtitle}</div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 font-rajdhani font-semibold leading-relaxed mb-4">
                    {map.description}
                  </p>

                  {/* Hazard Callout */}
                  <div className="bg-slate-950/70 border border-slate-800 p-2.5 rounded-lg flex items-start gap-2 text-[11px] text-amber-300 font-rajdhani">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{map.hazardDescription}</span>
                  </div>
                </div>

                {/* Footer or Unlock Note */}
                <div className="mt-4 pt-3 border-t border-slate-800/80">
                  {!isUnlocked ? (
                    <div className="flex items-center gap-1.5 text-[11px] text-red-400 font-mono">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{map.unlockRequirement}</span>
                    </div>
                  ) : (
                    <button
                      className={`w-full py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                      }`}
                    >
                      {isSelected ? 'SELECTED DROP ZONE' : 'DEPLOY HERE'}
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
