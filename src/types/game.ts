export type GameMode = 'survival' | 'endless' | 'boss_rush';
export type MapId = 'neon_city' | 'cyber_lab' | 'alien_wasteland';
export type CharacterId = 'viper' | 'titan' | 'cipher' | 'nova' | 'spectre';
export type WeaponId = 'blaster' | 'smg' | 'shotgun' | 'railgun' | 'lightning' | 'missiles' | 'vortex';

export type EnemyAIType = 
  | 'chaser' 
  | 'stalker' 
  | 'sniper' 
  | 'brute' 
  | 'kamikaze' 
  | 'shield_bearer' 
  | 'boss_titan' 
  | 'boss_overlord' 
  | 'boss_dreadnought';

export interface Vector2D {
  x: number;
  y: number;
}

export interface PlayerStats {
  maxHealth: number;
  healthRegen: number; // HP per sec
  shield: number;
  maxShield: number;
  shieldRegenDelay: number;
  armor: number; // % damage reduction
  moveSpeed: number;
  damageMultiplier: number;
  attackSpeedMultiplier: number;
  critChance: number; // 0 - 1
  critMultiplier: number; // e.g. 2.0
  magnetRange: number;
  cooldownReduction: number; // 0 - 0.5
  projectileCountBonus: number;
  projectilePierceBonus: number;
  projectileSpeedMultiplier: number;
  coinMultiplier: number;
  revives: number;
}

export interface ActiveWeapon {
  id: WeaponId;
  level: number;
  lastFired: number;
}

export interface Player {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  angle: number;
  health: number;
  shield: number;
  lastHitTime: number;
  stats: PlayerStats;
  weapons: ActiveWeapon[];
  xp: number;
  level: number;
  xpToNext: number;
  coins: number;
  
  // Dash
  isDashing: boolean;
  dashTimer: number;
  dashDuration: number;
  dashCooldown: number;
  dashCooldownMax: number;
  
  // Ultimate
  ultCharge: number; // 0 - 100
  ultMaxCharge: number;
  isUltActive: boolean;
  ultTimer: number;
  
  invulnerableTimer: number;
  kills: number;
  damageDealt: number;
  timeSurvived: number;
  characterId: CharacterId;
}

export interface Enemy {
  id: string;
  name: string;
  type: EnemyAIType;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  health: number;
  maxHealth: number;
  shield?: number;
  maxShield?: number;
  speed: number;
  baseSpeed: number;
  damage: number;
  xpValue: number;
  coinValue: number;
  color: string;
  secondaryColor: string;
  shootCooldown: number;
  shootTimer: number;
  specialTimer: number;
  isBoss: boolean;
  bossPhase?: number;
  bossMaxPhases?: number;
  angle: number;
  hitFlashTimer: number;
  state?: string;
  stateTimer?: number;
  targetX?: number;
  targetY?: number;
}

export interface Projectile {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
  isCrit: boolean;
  isPlayer: boolean;
  pierce: number;
  hitEnemies: Set<string>;
  color: string;
  glowColor: string;
  life: number;
  maxLife: number;
  weaponId?: WeaponId;
  trail: Vector2D[];
  homing?: boolean;
  homingTargetId?: string;
  isExplosive?: boolean;
  explosionRadius?: number;
  isLaser?: boolean;
  laserLength?: number;
  laserAngle?: number;
  bouncesLeft?: number;
  chainCount?: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  shape: 'circle' | 'spark' | 'ring' | 'smoke' | 'square' | 'shockwave';
  fadeSpeed: number;
  shrinkSpeed: number;
  glow?: boolean;
}

export interface FloatingText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  size: number;
  alpha: number;
  life: number;
  vy: number;
  isCrit?: boolean;
}

export type PickupType = 'xp' | 'coin' | 'health' | 'magnet' | 'nuke' | 'shield';

export interface Pickup {
  id: string;
  type: PickupType;
  x: number;
  y: number;
  value: number;
  radius: number;
  color: string;
  floatOffset: number;
  pulseTimer: number;
}

export interface MapObstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'pillar' | 'barrier' | 'crate' | 'generator';
  color: string;
}

export interface MapHazard {
  x: number;
  y: number;
  radius: number;
  type: 'electric' | 'radiation' | 'laser_beam';
  damage: number;
  pulse: number;
  angle?: number;
}

export interface MapData {
  id: MapId;
  name: string;
  subtitle: string;
  description: string;
  themeColor: string;
  ambientColor: string;
  gridColor: string;
  hazardDescription: string;
  difficultyModifier: number;
  unlocked: boolean;
  unlockRequirement: string;
  obstacles: MapObstacle[];
  hazards: MapHazard[];
}

export interface WeaponDef {
  id: WeaponId;
  name: string;
  category: string;
  description: string;
  baseDamage: number;
  baseFireRate: number; // shots per sec
  baseProjectiles: number;
  baseSpeed: number;
  basePierce: number;
  spread: number; // radians
  color: string;
  glowColor: string;
  soundType: string;
  levelDescriptions: string[];
}

export interface CharacterDef {
  id: CharacterId;
  name: string;
  title: string;
  lore: string;
  primaryColor: string;
  accentColor: string;
  startingWeapon: WeaponId;
  passiveDescription: string;
  statModifiers: Partial<PlayerStats>;
  ultName: string;
  ultDescription: string;
  unlocked: boolean;
  unlockRequirement: string;
}

export type UpgradeRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface UpgradeOption {
  id: string;
  title: string;
  category: 'weapon_new' | 'weapon_upgrade' | 'stat' | 'special';
  rarity: UpgradeRarity;
  description: string;
  weaponId?: WeaponId;
  weaponLevel?: number;
  iconName: string;
  apply: (player: Player) => void;
}

export interface MetaUpgradeDef {
  id: string;
  name: string;
  description: string;
  icon: string;
  currentLevel: number;
  maxLevel: number;
  baseCost: number;
  costMultiplier: number;
  stat: keyof PlayerStats;
  valuePerLevel: number;
  isPercentage: boolean;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  rewardCoins: number;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  category: 'combat' | 'survival' | 'progression' | 'boss';
}

export interface GameSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  screenShake: boolean;
  autoAim: boolean;
  autoFire: boolean;
  showDamageNumbers: boolean;
  touchControls: boolean;
  quality: 'high' | 'medium';
}

export interface RunSummary {
  kills: number;
  damageDealt: number;
  timeSurvived: number;
  coinsEarned: number;
  levelReached: number;
  bossesDefeated: number;
  mapId: MapId;
  characterId: CharacterId;
  mode: GameMode;
  victory: boolean;
  weapons: { id: WeaponId; level: number }[];
}
