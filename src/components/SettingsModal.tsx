import React, { useState } from 'react';
import { GameSettings } from '../types/game';
import { storageManager } from '../services/storage';
import { soundManager } from '../services/audio';
import { X, Volume2, Music, Sparkles, Crosshair, Zap, Eye, Smartphone } from 'lucide-react';

interface SettingsModalProps {
  onClose: () => void;
  onSettingsUpdated: (settings: GameSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, onSettingsUpdated }) => {
  const [settings, setSettings] = useState<GameSettings>(storageManager.getSettings());

  const update = (key: keyof GameSettings, val: unknown) => {
    const updated = { ...settings, [key]: val };
    setSettings(updated);
    storageManager.saveSettings(updated);
    soundManager.updateVolumes(updated.masterVolume, updated.sfxVolume, updated.musicVolume);
    onSettingsUpdated(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md font-orbitron select-none overflow-y-auto">
      <div className="max-w-xl w-full bg-slate-900/95 border border-slate-700 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black tracking-widest text-cyan-400 neon-glow-cyan">
              SYSTEM CONFIGURATION
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Customize audio, feedback, controls, and accessibility
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Audio Sliders */}
        <div className="space-y-4 bg-slate-950/60 border border-slate-800 p-4 rounded-2xl">
          <div className="text-xs font-bold text-slate-400 font-mono uppercase mb-2">AUDIO CHANNELS</div>

          {/* Master */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200 w-32">
              <Volume2 className="w-4 h-4 text-cyan-400" /> MASTER
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.masterVolume}
              onChange={(e) => update('masterVolume', parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <span className="text-xs font-mono text-slate-400 w-8 text-right">
              {Math.round(settings.masterVolume * 100)}%
            </span>
          </div>

          {/* Music */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200 w-32">
              <Music className="w-4 h-4 text-purple-400" /> MUSIC
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.musicVolume}
              onChange={(e) => update('musicVolume', parseFloat(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
            <span className="text-xs font-mono text-slate-400 w-8 text-right">
              {Math.round(settings.musicVolume * 100)}%
            </span>
          </div>

          {/* SFX */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200 w-32">
              <Sparkles className="w-4 h-4 text-amber-400" /> SFX
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.sfxVolume}
              onChange={(e) => update('sfxVolume', parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <span className="text-xs font-mono text-slate-400 w-8 text-right">
              {Math.round(settings.sfxVolume * 100)}%
            </span>
          </div>
        </div>

        {/* Gameplay Toggles */}
        <div className="space-y-3 bg-slate-950/60 border border-slate-800 p-4 rounded-2xl">
          <div className="text-xs font-bold text-slate-400 font-mono uppercase mb-2">GAMEPLAY & CONTROLS</div>

          {/* Auto-Fire */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Zap className="w-4 h-4 text-cyan-400" /> AUTO-FIRE WEAPONS
            </div>
            <button
              onClick={() => update('autoFire', !settings.autoFire)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                settings.autoFire ? 'bg-cyan-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.autoFire ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Auto-Aim */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Crosshair className="w-4 h-4 text-pink-400" /> AUTO-AIM TARGETING
            </div>
            <button
              onClick={() => update('autoAim', !settings.autoAim)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                settings.autoAim ? 'bg-cyan-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.autoAim ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Damage Numbers */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Eye className="w-4 h-4 text-emerald-400" /> FLOATING DAMAGE NUMBERS
            </div>
            <button
              onClick={() => update('showDamageNumbers', !settings.showDamageNumbers)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                settings.showDamageNumbers ? 'bg-cyan-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.showDamageNumbers ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Screen Shake */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Sparkles className="w-4 h-4 text-amber-400" /> SCREEN SHAKE IMPACTS
            </div>
            <button
              onClick={() => update('screenShake', !settings.screenShake)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                settings.screenShake ? 'bg-cyan-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.screenShake ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Force Mobile / Touch Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Smartphone className="w-4 h-4 text-purple-400" /> ON-SCREEN TOUCH CONTROLS
            </div>
            <button
              onClick={() => update('touchControls', !settings.touchControls)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                settings.touchControls ? 'bg-cyan-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.touchControls ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] active:scale-95"
        >
          CONFIRM SETTINGS
        </button>
      </div>
    </div>
  );
};
