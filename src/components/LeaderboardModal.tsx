import React from 'react';
import { storageManager } from '../services/storage';
import { X, Trophy, Skull, Clock, MapPin, User } from 'lucide-react';

interface LeaderboardModalProps {
  onClose: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({ onClose }) => {
  const scores = storageManager.getHighScores();
  const lifetime = storageManager.getLifetimeStats();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md font-orbitron select-none overflow-y-auto">
      <div className="max-w-4xl w-full bg-slate-900/95 border border-slate-700 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black tracking-widest text-cyan-400 neon-glow-cyan">
              MISSION RECORDS // LEADERBOARD
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              High scores and combat service telemetry
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Lifetime Telemetry Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-950/80 border border-slate-800 p-4 rounded-2xl">
          <div className="text-center">
            <div className="text-[10px] text-slate-400 font-mono">TOTAL KILLS</div>
            <div className="text-lg md:text-xl font-bold text-pink-400">{lifetime.totalKills.toLocaleString()}</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-slate-400 font-mono">TIME PLAYED</div>
            <div className="text-lg md:text-xl font-bold text-cyan-400">{formatTime(lifetime.totalTimePlayed)}</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-slate-400 font-mono">BOSSES DEFEATED</div>
            <div className="text-lg md:text-xl font-bold text-amber-400">{lifetime.bossesKilled}</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-slate-400 font-mono">TOTAL RUNS</div>
            <div className="text-lg md:text-xl font-bold text-purple-400">{lifetime.totalRuns}</div>
          </div>
        </div>

        {/* High Score List */}
        <div className="flex flex-col gap-2 max-h-[45vh] overflow-y-auto pr-1">
          {scores.length === 0 ? (
            <div className="text-center py-12 text-slate-500 font-mono">
              NO MISSION TELEMETRY RECORDED YET. DEPLOY TO GENERATE DATA!
            </div>
          ) : (
            scores.map((entry, index) => (
              <div
                key={index}
                className="bg-slate-950/60 border border-slate-800 hover:border-slate-700 p-3.5 rounded-xl flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 text-center font-black text-sm ${
                    index === 0 ? 'text-amber-400' : index === 1 ? 'text-slate-300' : index === 2 ? 'text-amber-600' : 'text-slate-500'
                  }`}>
                    #{index + 1}
                  </span>
                  <div>
                    <div className="text-sm font-black text-slate-100 flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-amber-400" />
                      <span>{entry.score.toLocaleString()} PTS</span>
                      <span className="text-[10px] font-mono text-cyan-400 uppercase bg-slate-900 px-1.5 py-0.5 rounded">
                        {entry.mode.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-400 font-rajdhani mt-0.5">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 text-slate-500" /> {entry.characterId.toUpperCase()}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" /> {entry.mapId.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right text-xs font-mono">
                  <div className="flex items-center gap-1 text-pink-400">
                    <Skull className="w-3.5 h-3.5" />
                    <span>{entry.kills}</span>
                  </div>
                  <div className="flex items-center gap-1 text-cyan-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{formatTime(entry.timeSurvived)}</span>
                  </div>
                  <div className="text-slate-500 text-[10px]">
                    {entry.date}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
