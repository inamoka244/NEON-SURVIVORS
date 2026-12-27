import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameMode, CharacterId, MapId, RunSummary, UpgradeOption, GameSettings, Player, Enemy } from './types/game';
import { GameEngine } from './game/engine';
import { inputManager } from './game/input';
import { soundManager } from './services/audio';
import { storageManager } from './services/storage';
import { generateUpgradeOptions } from './game/upgrades';

import { MainMenu } from './components/MainMenu';
import { HUD } from './components/HUD';
import { LevelUpModal } from './components/LevelUpModal';
import { BossWarning } from './components/BossWarning';
import { PauseMenu } from './components/PauseMenu';
import { GameOverModal } from './components/GameOverModal';
import { CharacterSelectModal } from './components/CharacterSelectModal';
import { MapSelectModal } from './components/MapSelectModal';
import { ArmoryModal } from './components/ArmoryModal';
import { AchievementsModal } from './components/AchievementsModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { SettingsModal } from './components/SettingsModal';
import { TouchControls } from './components/TouchControls';

export const App: React.FC = () => {
  // Navigation & Screen States
  const [screen, setScreen] = useState<'menu' | 'playing' | 'game_over'>('menu');
  const [activeModal, setActiveModal] = useState<
    'characters' | 'maps' | 'armory' | 'achievements' | 'leaderboard' | 'settings' | null
  >(null);

  // Selections
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterId>('viper');
  const [selectedMap, setSelectedMap] = useState<MapId>('neon_city');
  const [gameMode, setGameMode] = useState<GameMode>('survival');

  // In-Game States
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isLevelingUp, setIsLevelingUp] = useState<boolean>(false);
  const [upgradeOptions, setUpgradeOptions] = useState<UpgradeOption[]>([]);
  const [activeBossName, setActiveBossName] = useState<string | null>(null);
  const [runSummary, setRunSummary] = useState<RunSummary | null>(null);

  // HUD Snapshot State (polled from engine for React rendering)
  const [hudPlayer, setHudPlayer] = useState<Player | null>(null);
  const [hudBoss, setHudBoss] = useState<Enemy | null>(null);
  const [hudTime, setHudTime] = useState<number>(0);

  // Settings
  const [settings, setSettings] = useState<GameSettings>(storageManager.getSettings());

  // References
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GameEngine | null>(null);

  // Check touch device support
  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
  const showTouchControls = screen === 'playing' && (settings.touchControls || isTouchDevice);

  // Handle Pause trigger from key or button
  const handlePause = useCallback(() => {
    if (screen !== 'playing' || isLevelingUp) return;
    if (engineRef.current) {
      engineRef.current.pause();
    }
    setIsPaused(true);
  }, [screen, isLevelingUp]);

  const handleResume = useCallback(() => {
    setIsPaused(false);
    if (engineRef.current) {
      engineRef.current.resume();
    }
  }, []);

  // Initialize Input Manager callbacks
  useEffect(() => {
    inputManager.setPauseCallback(() => {
      if (screen === 'playing' && !isLevelingUp) {
        setIsPaused(prev => {
          if (!prev) {
            engineRef.current?.pause();
            return true;
          } else {
            engineRef.current?.resume();
            return false;
          }
        });
      }
    });
  }, [screen, isLevelingUp]);

  // Start a new game run
  const handleStartGame = (mode: GameMode) => {
    setGameMode(mode);
    setScreen('playing');
    setIsPaused(false);
    setIsLevelingUp(false);
    setActiveBossName(null);
    setRunSummary(null);

    // Audio init
    soundManager.init();
    soundManager.updateVolumes(settings.masterVolume, settings.sfxVolume, settings.musicVolume);

    // Cleanup previous engine if any
    if (engineRef.current) {
      engineRef.current.stop();
      engineRef.current = null;
    }

    // Wait for canvas to mount
    setTimeout(() => {
      if (!canvasRef.current) return;

      const engine = new GameEngine(
        canvasRef.current,
        selectedMap,
        selectedCharacter,
        mode,
        {
          onLevelUp: () => {
            if (!engineRef.current) return;
            const options = generateUpgradeOptions(engineRef.current.player);
            setUpgradeOptions(options);
            setIsLevelingUp(true);
          },
          onGameOver: (summary: RunSummary) => {
            setRunSummary(summary);
            setScreen('game_over');
          },
          onBossSpawn: (bossName: string) => {
            setActiveBossName(bossName);
          },
          onBossDefeated: () => {
            setActiveBossName(null);
          },
        }
      );

      // Apply settings to engine
      engine.autoAim = settings.autoAim;
      engine.autoFire = settings.autoFire;
      engine.showDamageNumbers = settings.showDamageNumbers;
      engine.enableScreenShake = settings.screenShake;

      engineRef.current = engine;
      engine.start();
    }, 50);
  };

  // Sync HUD state with game engine
  useEffect(() => {
    if (screen !== 'playing') return;

    const interval = setInterval(() => {
      if (engineRef.current) {
        setHudPlayer({ ...engineRef.current.player });
        setHudBoss(engineRef.current.activeBoss ? { ...engineRef.current.activeBoss } : null);
        setHudTime(engineRef.current.gameTime);
      }
    }, 1000 / 30); // 30 fps HUD refresh

    return () => clearInterval(interval);
  }, [screen]);

  // Level Up Card Picked
  const handleSelectUpgrade = (option: UpgradeOption) => {
    if (!engineRef.current) return;
    option.apply(engineRef.current.player);
    setIsLevelingUp(false);
    engineRef.current.resume();
  };

  // Action Buttons from HUD / Touch
  const handleDashAction = () => {
    inputManager.touchDash = true;
  };

  const handleUltimateAction = () => {
    inputManager.touchUlt = true;
  };

  // Settings update callback
  const handleSettingsUpdated = (newSettings: GameSettings) => {
    setSettings(newSettings);
    if (engineRef.current) {
      engineRef.current.autoAim = newSettings.autoAim;
      engineRef.current.autoFire = newSettings.autoFire;
      engineRef.current.showDamageNumbers = newSettings.showDamageNumbers;
      engineRef.current.enableScreenShake = newSettings.screenShake;
    }
  };

  // Clean exit to menu
  const handleQuitToMenu = () => {
    if (engineRef.current) {
      engineRef.current.stop();
      engineRef.current = null;
    }
    soundManager.stopMusic();
    setIsPaused(false);
    setIsLevelingUp(false);
    setScreen('menu');
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 text-slate-100 select-none">
      {/* 1. Main Menu View */}
      {screen === 'menu' && (
        <MainMenu
          selectedCharacter={selectedCharacter}
          selectedMap={selectedMap}
          onStartGame={handleStartGame}
          onOpenCharacters={() => setActiveModal('characters')}
          onOpenMaps={() => setActiveModal('maps')}
          onOpenArmory={() => setActiveModal('armory')}
          onOpenAchievements={() => setActiveModal('achievements')}
          onOpenLeaderboard={() => setActiveModal('leaderboard')}
          onOpenSettings={() => setActiveModal('settings')}
        />
      )}

      {/* 2. In-Game Canvas */}
      {screen === 'playing' && (
        <>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block cursor-crosshair"
          />

          {/* HUD Overlay */}
          {hudPlayer && (
            <HUD
              player={hudPlayer}
              boss={hudBoss}
              gameTime={hudTime}
              onPause={handlePause}
              onDash={handleDashAction}
              onUltimate={handleUltimateAction}
            />
          )}

          {/* Virtual Touch Controls for Mobile/Tablet */}
          {showTouchControls && (
            <TouchControls
              onDash={handleDashAction}
              onUltimate={handleUltimateAction}
            />
          )}

          {/* Boss Warning Alert Siren Banner */}
          {activeBossName && (
            <BossWarning
              bossName={activeBossName}
              onDismiss={() => setActiveBossName(null)}
            />
          )}

          {/* Level Up Upgrade Card Draft Modal */}
          {isLevelingUp && (
            <LevelUpModal
              options={upgradeOptions}
              onSelect={handleSelectUpgrade}
            />
          )}

          {/* Pause Menu Modal */}
          {isPaused && hudPlayer && (
            <PauseMenu
              player={hudPlayer}
              gameTime={hudTime}
              onResume={handleResume}
              onRestart={() => handleStartGame(gameMode)}
              onOpenSettings={() => setActiveModal('settings')}
              onQuit={handleQuitToMenu}
            />
          )}
        </>
      )}

      {/* 3. Game Over Screen */}
      {screen === 'game_over' && runSummary && (
        <GameOverModal
          summary={runSummary}
          onRestart={() => handleStartGame(gameMode)}
          onHome={handleQuitToMenu}
        />
      )}

      {/* 4. Global Floating Modals */}
      {activeModal === 'characters' && (
        <CharacterSelectModal
          selectedCharacter={selectedCharacter}
          onSelectCharacter={(id) => {
            setSelectedCharacter(id);
            setActiveModal(null);
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'maps' && (
        <MapSelectModal
          selectedMap={selectedMap}
          onSelectMap={(id) => {
            setSelectedMap(id);
            setActiveModal(null);
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'armory' && (
        <ArmoryModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'achievements' && (
        <AchievementsModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'leaderboard' && (
        <LeaderboardModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'settings' && (
        <SettingsModal
          onClose={() => setActiveModal(null)}
          onSettingsUpdated={handleSettingsUpdated}
        />
      )}
    </div>
  );
};

export default App;
