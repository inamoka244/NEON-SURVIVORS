import { GameSettings, MetaUpgradeDef, AchievementDef, CharacterId, MapId, GameMode, RunSummary } from '../types/game';

const STORAGE_KEYS = {
  COINS: 'neon_survivors_coins',
  META_UPGRADES: 'neon_survivors_meta_upgrades',
  CHARACTERS: 'neon_survivors_characters',
  MAPS: 'neon_survivors_maps',
  ACHIEVEMENTS: 'neon_survivors_achievements',
  HIGH_SCORES: 'neon_survivors_highscores',
  SETTINGS: 'neon_survivors_settings',
  LIFETIME_STATS: 'neon_survivors_stats',
};

export const DEFAULT_SETTINGS: GameSettings = {
  masterVolume: 0.8,
  musicVolume: 0.6,
  sfxVolume: 0.85,
  screenShake: true,
  autoAim: false,
  autoFire: true,
  showDamageNumbers: true,
  touchControls: false,
  quality: 'high',
};

export const INITIAL_META_UPGRADES: MetaUpgradeDef[] = [
  {
    id: 'health',
    name: 'Nano Plating',
    description: '+15 Max Health per level',
    icon: 'Heart',
    currentLevel: 0,
    maxLevel: 5,
    baseCost: 150,
    costMultiplier: 1.8,
    stat: 'maxHealth',
    valuePerLevel: 15,
    isPercentage: false,
  },
  {
    id: 'damage',
    name: 'Overcharged Capacitor',
    description: '+10% All Weapons Damage per level',
    icon: 'Zap',
    currentLevel: 0,
    maxLevel: 5,
    baseCost: 200,
    costMultiplier: 1.9,
    stat: 'damageMultiplier',
    valuePerLevel: 0.10,
    isPercentage: true,
  },
  {
    id: 'speed',
    name: 'Cybernetic Thrusters',
    description: '+8% Movement Speed per level',
    icon: 'Wind',
    currentLevel: 0,
    maxLevel: 5,
    baseCost: 120,
    costMultiplier: 1.7,
    stat: 'moveSpeed',
    valuePerLevel: 25,
    isPercentage: false,
  },
  {
    id: 'crit',
    name: 'Synaptic Targeting',
    description: '+4% Critical Strike Chance per level',
    icon: 'Crosshair',
    currentLevel: 0,
    maxLevel: 5,
    baseCost: 180,
    costMultiplier: 1.8,
    stat: 'critChance',
    valuePerLevel: 0.04,
    isPercentage: true,
  },
  {
    id: 'magnet',
    name: 'Flux Magnetizer',
    description: '+25% Item & XP Collection Radius per level',
    icon: 'Magnet',
    currentLevel: 0,
    maxLevel: 5,
    baseCost: 100,
    costMultiplier: 1.6,
    stat: 'magnetRange',
    valuePerLevel: 35,
    isPercentage: false,
  },
  {
    id: 'armor',
    name: 'Dermal Subdermal Weave',
    description: '+5% Damage Reduction per level',
    icon: 'Shield',
    currentLevel: 0,
    maxLevel: 5,
    baseCost: 220,
    costMultiplier: 2.0,
    stat: 'armor',
    valuePerLevel: 0.05,
    isPercentage: true,
  },
  {
    id: 'economy',
    name: 'Crypto Siphon',
    description: '+15% Cyber Coins Drop Yield per level',
    icon: 'Coins',
    currentLevel: 0,
    maxLevel: 5,
    baseCost: 160,
    costMultiplier: 1.8,
    stat: 'coinMultiplier',
    valuePerLevel: 0.15,
    isPercentage: true,
  },
  {
    id: 'revive',
    name: 'Quantum Reconstructor',
    description: '+1 Extra Life per run (Revive with 50% HP)',
    icon: 'RefreshCw',
    currentLevel: 0,
    maxLevel: 2,
    baseCost: 800,
    costMultiplier: 2.5,
    stat: 'revives',
    valuePerLevel: 1,
    isPercentage: false,
  },
];

export const INITIAL_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_blood',
    title: 'First Blood',
    description: 'Eliminate your first cybernetic threat',
    rewardCoins: 50,
    icon: 'Skull',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    category: 'combat',
  },
  {
    id: 'swarm_slayer',
    title: 'Swarm Slayer',
    description: 'Eliminate 500 total enemies',
    rewardCoins: 200,
    icon: 'Flame',
    unlocked: false,
    progress: 0,
    maxProgress: 500,
    category: 'combat',
  },
  {
    id: 'boss_hunter',
    title: 'Titan Dismantler',
    description: 'Defeat the Cyber-Mech Titan',
    rewardCoins: 400,
    icon: 'Award',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    category: 'boss',
  },
  {
    id: 'boss_overlord',
    title: 'Bio-Synth Purifier',
    description: 'Defeat the Bio-Synth Overlord',
    rewardCoins: 600,
    icon: 'Trophy',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    category: 'boss',
  },
  {
    id: 'survivor_5m',
    title: 'Neon Veteran',
    description: 'Survive for 5 minutes in a single run',
    rewardCoins: 250,
    icon: 'Clock',
    unlocked: false,
    progress: 0,
    maxProgress: 300,
    category: 'survival',
  },
  {
    id: 'survivor_10m',
    title: 'Apex Survivor',
    description: 'Survive for 10 minutes in a single run',
    rewardCoins: 500,
    icon: 'ShieldCheck',
    unlocked: false,
    progress: 0,
    maxProgress: 600,
    category: 'survival',
  },
  {
    id: 'crypto_baron',
    title: 'Crypto Baron',
    description: 'Collect 1,000 Cyber Coins',
    rewardCoins: 300,
    icon: 'Coins',
    unlocked: false,
    progress: 0,
    maxProgress: 1000,
    category: 'progression',
  },
  {
    id: 'max_arsenal',
    title: 'Full Arsenal',
    description: 'Equip 4 or more weapons simultaneously',
    rewardCoins: 250,
    icon: 'Cpu',
    unlocked: false,
    progress: 0,
    maxProgress: 4,
    category: 'progression',
  },
  {
    id: 'crit_master',
    title: 'Critical Overdrive',
    description: 'Deal 100 critical hits',
    rewardCoins: 200,
    icon: 'Crosshair',
    unlocked: false,
    progress: 0,
    maxProgress: 100,
    category: 'combat',
  },
  {
    id: 'endless_champ',
    title: 'Infinite Protocol',
    description: 'Reach wave 15 in Endless Mode',
    rewardCoins: 500,
    icon: 'Activity',
    unlocked: false,
    progress: 0,
    maxProgress: 15,
    category: 'survival',
  },
];

export interface LifetimeStats {
  totalKills: number;
  totalDeaths: number;
  totalRuns: number;
  totalTimePlayed: number; // in seconds
  totalDamageDealt: number;
  totalCoinsCollected: number;
  bossesKilled: number;
}

export interface HighScoreEntry {
  mapId: MapId;
  mode: GameMode;
  score: number;
  timeSurvived: number;
  kills: number;
  characterId: CharacterId;
  date: string;
}

class StorageManager {
  // Coins
  public getCoins(): number {
    const val = localStorage.getItem(STORAGE_KEYS.COINS);
    return val ? parseInt(val, 10) : 100; // Starter gift of 100 coins
  }

  public setCoins(amount: number): void {
    localStorage.setItem(STORAGE_KEYS.COINS, Math.max(0, amount).toString());
  }

  public addCoins(amount: number): number {
    const current = this.getCoins();
    const updated = current + amount;
    this.setCoins(updated);
    return updated;
  }

  // Meta Upgrades
  public getMetaUpgrades(): MetaUpgradeDef[] {
    const data = localStorage.getItem(STORAGE_KEYS.META_UPGRADES);
    if (!data) return INITIAL_META_UPGRADES;
    try {
      const saved: Record<string, number> = JSON.parse(data);
      return INITIAL_META_UPGRADES.map(up => ({
        ...up,
        currentLevel: saved[up.id] !== undefined ? saved[up.id] : 0,
      }));
    } catch {
      return INITIAL_META_UPGRADES;
    }
  }

  public upgradeMeta(id: string): boolean {
    const upgrades = this.getMetaUpgrades();
    const target = upgrades.find(u => u.id === id);
    if (!target || target.currentLevel >= target.maxLevel) return false;

    const cost = Math.round(target.baseCost * Math.pow(target.costMultiplier, target.currentLevel));
    const coins = this.getCoins();
    if (coins < cost) return false;

    this.setCoins(coins - cost);
    target.currentLevel += 1;

    const map: Record<string, number> = {};
    upgrades.forEach(u => {
      map[u.id] = u.currentLevel;
    });
    localStorage.setItem(STORAGE_KEYS.META_UPGRADES, JSON.stringify(map));
    return true;
  }

  // Unlocked Characters
  public getUnlockedCharacters(): CharacterId[] {
    const data = localStorage.getItem(STORAGE_KEYS.CHARACTERS);
    if (!data) return ['viper', 'titan']; // starter unlocked
    try {
      return JSON.parse(data);
    } catch {
      return ['viper', 'titan'];
    }
  }

  public unlockCharacter(charId: CharacterId) {
    const unlocked = this.getUnlockedCharacters();
    if (!unlocked.includes(charId)) {
      unlocked.push(charId);
      localStorage.setItem(STORAGE_KEYS.CHARACTERS, JSON.stringify(unlocked));
    }
  }

  // Unlocked Maps
  public getUnlockedMaps(): MapId[] {
    const data = localStorage.getItem(STORAGE_KEYS.MAPS);
    if (!data) return ['neon_city', 'cyber_lab'];
    try {
      return JSON.parse(data);
    } catch {
      return ['neon_city', 'cyber_lab'];
    }
  }

  public unlockMap(mapId: MapId) {
    const unlocked = this.getUnlockedMaps();
    if (!unlocked.includes(mapId)) {
      unlocked.push(mapId);
      localStorage.setItem(STORAGE_KEYS.MAPS, JSON.stringify(unlocked));
    }
  }

  // Achievements
  public getAchievements(): AchievementDef[] {
    const data = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
    if (!data) return INITIAL_ACHIEVEMENTS;
    try {
      const saved: Record<string, { unlocked: boolean; progress: number }> = JSON.parse(data);
      return INITIAL_ACHIEVEMENTS.map(ach => ({
        ...ach,
        unlocked: saved[ach.id]?.unlocked ?? false,
        progress: saved[ach.id]?.progress ?? 0,
      }));
    } catch {
      return INITIAL_ACHIEVEMENTS;
    }
  }

  public updateAchievementProgress(id: string, progressDelta: number, absoluteValue?: number): boolean {
    const achievements = this.getAchievements();
    const ach = achievements.find(a => a.id === id);
    if (!ach || ach.unlocked) return false;

    if (absoluteValue !== undefined) {
      ach.progress = Math.max(ach.progress, absoluteValue);
    } else {
      ach.progress += progressDelta;
    }

    let newlyUnlocked = false;
    if (ach.progress >= ach.maxProgress) {
      ach.unlocked = true;
      ach.progress = ach.maxProgress;
      this.addCoins(ach.rewardCoins);
      newlyUnlocked = true;
    }

    const map: Record<string, { unlocked: boolean; progress: number }> = {};
    achievements.forEach(a => {
      map[a.id] = { unlocked: a.unlocked, progress: a.progress };
    });
    localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(map));
    return newlyUnlocked;
  }

  // High Scores
  public getHighScores(): HighScoreEntry[] {
    const data = localStorage.getItem(STORAGE_KEYS.HIGH_SCORES);
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  public saveHighScore(entry: HighScoreEntry): boolean {
    const scores = this.getHighScores();
    scores.push(entry);
    // Sort descending by score
    scores.sort((a, b) => b.score - a.score);
    const topScores = scores.slice(0, 20);
    localStorage.setItem(STORAGE_KEYS.HIGH_SCORES, JSON.stringify(topScores));
    return true;
  }

  // Settings
  public getSettings(): GameSettings {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!data) return DEFAULT_SETTINGS;
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  public saveSettings(settings: GameSettings) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }

  // Lifetime Stats
  public getLifetimeStats(): LifetimeStats {
    const data = localStorage.getItem(STORAGE_KEYS.LIFETIME_STATS);
    if (!data) {
      return {
        totalKills: 0,
        totalDeaths: 0,
        totalRuns: 0,
        totalTimePlayed: 0,
        totalDamageDealt: 0,
        totalCoinsCollected: 0,
        bossesKilled: 0,
      };
    }
    try {
      return JSON.parse(data);
    } catch {
      return {
        totalKills: 0,
        totalDeaths: 0,
        totalRuns: 0,
        totalTimePlayed: 0,
        totalDamageDealt: 0,
        totalCoinsCollected: 0,
        bossesKilled: 0,
      };
    }
  }

  public recordRun(summary: RunSummary) {
    const stats = this.getLifetimeStats();
    stats.totalRuns += 1;
    stats.totalKills += summary.kills;
    stats.totalDamageDealt += summary.damageDealt;
    stats.totalTimePlayed += summary.timeSurvived;
    stats.totalCoinsCollected += summary.coinsEarned;
    stats.bossesKilled += summary.bossesDefeated;
    if (!summary.victory) stats.totalDeaths += 1;

    localStorage.setItem(STORAGE_KEYS.LIFETIME_STATS, JSON.stringify(stats));

    // Save high score
    const score = Math.round(summary.kills * 100 + summary.timeSurvived * 15 + summary.damageDealt / 20 + summary.bossesDefeated * 2500);
    this.saveHighScore({
      mapId: summary.mapId,
      mode: summary.mode,
      score,
      timeSurvived: summary.timeSurvived,
      kills: summary.kills,
      characterId: summary.characterId,
      date: new Date().toLocaleDateString(),
    });

    // Check unlocks & achievements
    if (stats.totalKills >= 1) this.updateAchievementProgress('first_blood', 1);
    this.updateAchievementProgress('swarm_slayer', summary.kills);
    this.updateAchievementProgress('survivor_5m', 0, summary.timeSurvived);
    this.updateAchievementProgress('survivor_10m', 0, summary.timeSurvived);
    this.updateAchievementProgress('crypto_baron', summary.coinsEarned);

    // Unlocks
    if (stats.totalKills >= 150) this.unlockCharacter('cipher');
    if (stats.bossesKilled >= 1) this.unlockCharacter('nova');
    if (score >= 50000) this.unlockCharacter('spectre');
    if (summary.timeSurvived >= 300) this.unlockMap('alien_wasteland');
  }
}

export const storageManager = new StorageManager();
