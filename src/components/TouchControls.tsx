import React, { useState, useRef, useEffect } from 'react';
import { inputManager } from '../game/input';
import { Zap, Shield } from 'lucide-react';

interface TouchControlsProps {
  onDash: () => void;
  onUltimate: () => void;
}

export const TouchControls: React.FC<TouchControlsProps> = ({ onDash, onUltimate }) => {
  const [stickActive, setStickActive] = useState(false);
  const [stickPos, setStickPos] = useState({ x: 0, y: 0 });
  const [touchStartPos, setTouchStartPos] = useState({ x: 0, y: 0 });
  const touchZoneRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    const rect = touchZoneRef.current?.getBoundingClientRect();
    if (!rect) return;

    const startX = touch.clientX - rect.left;
    const startY = touch.clientY - rect.top;

    setTouchStartPos({ x: startX, y: startY });
    setStickPos({ x: 0, y: 0 });
    setStickActive(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!stickActive) return;
    const touch = e.touches[0];
    const rect = touchZoneRef.current?.getBoundingClientRect();
    if (!rect) return;

    const curX = touch.clientX - rect.left;
    const curY = touch.clientY - rect.top;

    const dx = curX - touchStartPos.x;
    const dy = curY - touchStartPos.y;
    const dist = Math.hypot(dx, dy);
    const maxDist = 45;

    let moveX = dx;
    let moveY = dy;
    if (dist > maxDist) {
      moveX = (dx / dist) * maxDist;
      moveY = (dy / dist) * maxDist;
    }

    setStickPos({ x: moveX, y: moveY });
    inputManager.touchMoveX = moveX / maxDist;
    inputManager.touchMoveY = moveY / maxDist;
  };

  const handleTouchEnd = () => {
    setStickActive(false);
    setStickPos({ x: 0, y: 0 });
    inputManager.touchMoveX = 0;
    inputManager.touchMoveY = 0;
  };

  useEffect(() => {
    return () => {
      inputManager.touchMoveX = 0;
      inputManager.touchMoveY = 0;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-30 pointer-events-none select-none font-orbitron">
      {/* Left Joystick Area */}
      <div
        ref={touchZoneRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className="absolute bottom-6 left-6 w-44 h-44 rounded-full border-2 border-cyan-500/20 bg-slate-950/30 backdrop-blur-sm pointer-events-auto flex items-center justify-center touch-none"
      >
        <div className="w-16 h-16 rounded-full border border-cyan-500/40 bg-cyan-950/40 flex items-center justify-center">
          <div
            className="w-10 h-10 rounded-full bg-cyan-400/80 shadow-[0_0_15px_rgba(6,182,212,0.8)]"
            style={{
              transform: `translate(${stickPos.x}px, ${stickPos.y}px)`,
              transition: stickActive ? 'none' : 'transform 0.15s ease-out',
            }}
          />
        </div>
        <span className="absolute -bottom-5 text-[9px] text-cyan-400/60 font-mono tracking-wider">
          MOVE JOYSTICK
        </span>
      </div>

      {/* Right Action Buttons */}
      <div className="absolute bottom-8 right-6 flex flex-col items-end gap-4 pointer-events-auto">
        {/* Dash Button */}
        <button
          onTouchStart={(e) => { e.preventDefault(); onDash(); }}
          onClick={onDash}
          className="w-16 h-16 rounded-2xl bg-cyan-950/80 border-2 border-cyan-400 text-cyan-300 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)] active:scale-90"
        >
          <Shield className="w-5 h-5" />
          <span className="text-[10px] font-black mt-0.5">DASH</span>
        </button>

        {/* Ultimate Button */}
        <button
          onTouchStart={(e) => { e.preventDefault(); onUltimate(); }}
          onClick={onUltimate}
          className="w-18 h-18 rounded-2xl bg-purple-950/90 border-2 border-purple-400 text-purple-200 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.6)] active:scale-90"
        >
          <Zap className="w-6 h-6 text-amber-300 animate-pulse" />
          <span className="text-[11px] font-black mt-0.5">ULTIMATE</span>
        </button>
      </div>
    </div>
  );
};
