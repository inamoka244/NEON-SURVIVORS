import { 
  Player, Enemy, Projectile, Particle, FloatingText, Pickup, 
  MapData, GameMode, CharacterDef, RunSummary, EnemyAIType, WeaponId
} from '../types/game';
import { WEAPONS, CHARACTERS, MAPS } from './constants';
import { inputManager } from './input';
import { soundManager } from '../services/audio';
import { storageManager } from '../services/storage';

export interface EngineCallbacks {
  onLevelUp: () => void;
  onGameOver: (summary: RunSummary) => void;
  onBossSpawn: (bossName: string) => void;
  onBossDefeated: (bossName: string) => void;
}

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private callbacks: EngineCallbacks;

  // Game state
  public isRunning: boolean = false;
  public isPaused: boolean = false;
  public gameTime: number = 0; // seconds
  public waveNumber: number = 1;
  public mode: GameMode = 'survival';
  public currentMap: MapData;
  public character: CharacterDef;

  // Entities
  public player!: Player;
  public enemies: Enemy[] = [];
  public projectiles: Projectile[] = [];
  public particles: Particle[] = [];
  public floatingTexts: FloatingText[] = [];
  public pickups: Pickup[] = [];

  // Camera & View
  public camera = { x: 0, y: 0 };
  public screenShake = { intensity: 0, timer: 0 };

  // Spawning & Bosses
  private spawnTimer: number = 0;
  private spawnInterval: number = 1.2;
  public activeBoss: Enemy | null = null;
  private bossSpawnedTimers: Set<number> = new Set();

  // Settings
  public autoAim: boolean = false;
  public autoFire: boolean = true;
  public showDamageNumbers: boolean = true;
  public enableScreenShake: boolean = true;

  // Animation frame
  private animFrameId: number | null = null;
  private lastTime: number = 0;

  constructor(
    canvas: HTMLCanvasElement,
    mapId: string,
    characterId: string,
    mode: GameMode,
    callbacks: EngineCallbacks
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.callbacks = callbacks;
    this.mode = mode;

    this.currentMap = MAPS.find(m => m.id === mapId) || MAPS[0];
    this.character = CHARACTERS.find(c => c.id === characterId) || CHARACTERS[0];

    this.initPlayer();
    this.applyMetaUpgrades();
    this.handleResize();
    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  };

  private initPlayer() {
    const meta = storageManager.getMetaUpgrades();
    const findMeta = (stat: string) => {
      const up = meta.find(m => m.stat === stat);
      return up ? up.currentLevel * up.valuePerLevel : 0;
    };

    const baseHealth = 120 + findMeta('maxHealth');
    const baseDamage = 1.0 + findMeta('damageMultiplier');
    const baseSpeed = 300 + findMeta('moveSpeed');
    const baseCrit = 0.08 + findMeta('critChance');
    const baseArmor = 0.0 + findMeta('armor');
    const baseMagnet = 110 + findMeta('magnetRange');
    const baseCoinMult = 1.0 + findMeta('coinMultiplier');
    const baseRevives = Math.round(findMeta('revives'));

    this.player = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      radius: 18,
      angle: 0,
      health: baseHealth,
      shield: 50,
      lastHitTime: 0,
      stats: {
        maxHealth: baseHealth,
        healthRegen: 0.5,
        shield: 50,
        maxShield: 50,
        shieldRegenDelay: 3.0,
        armor: baseArmor,
        moveSpeed: baseSpeed,
        damageMultiplier: baseDamage,
        attackSpeedMultiplier: 1.0,
        critChance: baseCrit,
        critMultiplier: 2.0,
        magnetRange: baseMagnet,
        cooldownReduction: 0,
        projectileCountBonus: 0,
        projectilePierceBonus: 0,
        projectileSpeedMultiplier: 1.0,
        coinMultiplier: baseCoinMult,
        revives: baseRevives,
      },
      weapons: [
        { id: this.character.startingWeapon, level: 1, lastFired: 0 }
      ],
      xp: 0,
      level: 1,
      xpToNext: 40,
      coins: 0,
      isDashing: false,
      dashTimer: 0,
      dashDuration: 0.22,
      dashCooldown: 0,
      dashCooldownMax: 2.2,
      ultCharge: 0,
      ultMaxCharge: 100,
      isUltActive: false,
      ultTimer: 0,
      invulnerableTimer: 0,
      kills: 0,
      damageDealt: 0,
      timeSurvived: 0,
      characterId: this.character.id,
    };

    // Apply character specific passive stat modifiers
    if (this.character.statModifiers) {
      Object.assign(this.player.stats, this.character.statModifiers);
      this.player.health = this.player.stats.maxHealth;
      this.player.shield = this.player.stats.maxShield;
    }
  }

  private applyMetaUpgrades() {
    // Already integrated in initPlayer!
  }

  public start() {
    this.isRunning = true;
    this.isPaused = false;
    this.lastTime = performance.now();
    soundManager.startMusic(false);
    this.loop(this.lastTime);
  }

  public pause() {
    this.isPaused = true;
  }

  public resume() {
    this.isPaused = false;
    this.lastTime = performance.now();
  }

  public stop() {
    this.isRunning = false;
    soundManager.stopMusic();
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    window.removeEventListener('resize', this.handleResize);
  }

  private loop = (time: number) => {
    if (!this.isRunning) return;

    const dt = Math.min((time - this.lastTime) / 1000, 0.1); // clamp delta
    this.lastTime = time;

    if (!this.isPaused) {
      this.update(dt);
    }

    this.render();

    this.animFrameId = requestAnimationFrame(this.loop);
  };

  // ==========================================
  // UPDATE LOGIC
  // ==========================================
  private update(dt: number) {
    this.gameTime += dt;
    this.player.timeSurvived = Math.floor(this.gameTime);

    // Update screen shake
    if (this.screenShake.timer > 0) {
      this.screenShake.timer -= dt;
      if (this.screenShake.timer <= 0) {
        this.screenShake.intensity = 0;
      }
    }

    // Camera follow
    const targetCamX = this.player.x - this.canvas.width / 2;
    const targetCamY = this.player.y - this.canvas.height / 2;
    this.camera.x += (targetCamX - this.camera.x) * 0.12;
    this.camera.y += (targetCamY - this.camera.y) * 0.12;

    this.updatePlayer(dt);
    this.updateWeapons(dt);
    this.updateProjectiles(dt);
    this.updateEnemies(dt);
    this.updatePickups(dt);
    this.updateParticles(dt);
    this.updateFloatingTexts(dt);
    this.updateSpawning(dt);
    this.checkMapHazards(dt);
  }

  private updatePlayer(dt: number) {
    const playerScreenX = this.player.x - this.camera.x;
    const playerScreenY = this.player.y - this.camera.y;
    const input = inputManager.getInput(playerScreenX, playerScreenY, this.autoFire);

    // Auto-aim support
    let aimAngle = input.aimAngle;
    if (this.autoAim || inputManager.touchAimAngle !== null) {
      const closest = this.getClosestEnemy();
      if (closest) {
        aimAngle = Math.atan2(closest.y - this.player.y, closest.x - this.player.x);
      }
    }
    this.player.angle = aimAngle;

    // Shield Regen
    if (this.gameTime - this.player.lastHitTime > this.player.stats.shieldRegenDelay) {
      if (this.player.shield < this.player.stats.maxShield) {
        this.player.shield = Math.min(this.player.stats.maxShield, this.player.shield + 12 * dt);
      }
    }

    // Health Regen
    if (this.player.stats.healthRegen > 0 && this.player.health < this.player.stats.maxHealth) {
      this.player.health = Math.min(this.player.stats.maxHealth, this.player.health + this.player.stats.healthRegen * dt);
    }

    // Dash
    if (this.player.dashCooldown > 0) {
      this.player.dashCooldown -= dt;
    }

    if (input.dashRequested && this.player.dashCooldown <= 0 && !this.player.isDashing) {
      this.triggerDash(input.moveX, input.moveY);
    }

    if (this.player.isDashing) {
      this.player.dashTimer -= dt;
      // Spawn dash ghost trail
      this.particles.push({
        x: this.player.x,
        y: this.player.y,
        vx: 0,
        vy: 0,
        size: this.player.radius,
        color: this.character.primaryColor,
        alpha: 0.6,
        life: 0.2,
        maxLife: 0.2,
        shape: 'circle',
        fadeSpeed: 3.0,
        shrinkSpeed: 10,
        glow: true,
      });

      if (this.player.dashTimer <= 0) {
        this.player.isDashing = false;
        this.player.dashCooldown = this.player.dashCooldownMax;
      }
    } else {
      // Normal movement
      const speed = this.player.stats.moveSpeed;
      this.player.vx = input.moveX * speed;
      this.player.vy = input.moveY * speed;
    }

    this.player.x += this.player.vx * dt;
    this.player.y += this.player.vy * dt;

    // Obstacle collisions
    this.resolveObstacleCollisions(this.player, this.player.radius);

    // Invulnerability timer
    if (this.player.invulnerableTimer > 0) {
      this.player.invulnerableTimer -= dt;
    }

    // Ultimate Ability Trigger
    if (input.ultRequested && this.player.ultCharge >= this.player.ultMaxCharge && !this.player.isUltActive) {
      this.triggerUltimate();
    }

    if (this.player.isUltActive) {
      this.player.ultTimer -= dt;
      if (this.player.ultTimer <= 0) {
        this.player.isUltActive = false;
      }
    }
  }

  private triggerDash(moveX: number, moveY: number) {
    this.player.isDashing = true;
    this.player.dashTimer = this.player.dashDuration;
    this.player.invulnerableTimer = this.player.dashDuration + 0.1;
    soundManager.playDash();

    let dashDirX = moveX;
    let dashDirY = moveY;
    if (dashDirX === 0 && dashDirY === 0) {
      dashDirX = Math.cos(this.player.angle);
      dashDirY = Math.sin(this.player.angle);
    }
    const dashSpeed = this.player.stats.moveSpeed * 2.8;
    this.player.vx = dashDirX * dashSpeed;
    this.player.vy = dashDirY * dashSpeed;

    this.triggerScreenShake(4, 0.15);
  }

  private triggerUltimate() {
    this.player.ultCharge = 0;
    this.player.isUltActive = true;
    this.player.ultTimer = 4.0;
    soundManager.playUltimate();
    this.triggerScreenShake(12, 0.5);

    // Visual Shockwave
    this.particles.push({
      x: this.player.x,
      y: this.player.y,
      vx: 0,
      vy: 0,
      size: 50,
      color: this.character.accentColor,
      alpha: 1.0,
      life: 0.8,
      maxLife: 0.8,
      shape: 'shockwave',
      fadeSpeed: 1.2,
      shrinkSpeed: -800, // expands outward
      glow: true,
    });

    // Character specific ultimate effect
    switch (this.player.characterId) {
      case 'viper': { // Neon Chrono Blink: 360 degree high damage plasma burst
        for (let i = 0; i < 36; i++) {
          const angle = (i / 36) * Math.PI * 2;
          this.spawnPlayerProjectile(this.player.x, this.player.y, angle, 65, 800, '#06b6d4', 'blaster', 3);
        }
        break;
      }
      case 'titan': { // Titan Fortress: huge barrier shock destroying enemy projectiles and knocking back
        this.enemies.forEach(e => {
          const dist = Math.hypot(e.x - this.player.x, e.y - this.player.y);
          if (dist < 400) {
            e.health -= 140 * this.player.stats.damageMultiplier;
            const knockAngle = Math.atan2(e.y - this.player.y, e.x - this.player.x);
            e.vx = Math.cos(knockAngle) * 500;
            e.vy = Math.sin(knockAngle) * 500;
          }
        });
        // Clear enemy projectiles
        this.projectiles = this.projectiles.filter(p => p.isPlayer);
        break;
      }
      case 'cipher': { // Overload EMP: stuns all enemies, kills bullets, deals 100 dmg
        this.enemies.forEach(e => {
          e.health -= 120 * this.player.stats.damageMultiplier;
          e.speed = 0;
          setTimeout(() => { e.speed = e.baseSpeed; }, 2500);
        });
        this.projectiles = this.projectiles.filter(p => p.isPlayer);
        break;
      }
      case 'nova': { // Supernova orbital laser strikes
        for (let i = 0; i < 8; i++) {
          setTimeout(() => {
            if (!this.isRunning) return;
            const rx = this.player.x + (Math.random() - 0.5) * 600;
            const ry = this.player.y + (Math.random() - 0.5) * 600;
            this.createExplosion(rx, ry, 120, 180 * this.player.stats.damageMultiplier, '#ec4899', true);
          }, i * 150);
        }
        break;
      }
      case 'spectre': { // Singularity Collapse
        for (let i = 0; i < 3; i++) {
          const angle = this.player.angle + (i - 1) * 0.4;
          this.spawnPlayerProjectile(this.player.x, this.player.y, angle, 120, 200, '#a855f7', 'vortex', 999);
        }
        break;
      }
    }
  }

  // Weapons & Firing
  private updateWeapons(dt: number) {
    const input = inputManager.getInput(this.player.x - this.camera.x, this.player.y - this.camera.y, this.autoFire);
    if (!input.isShooting && !this.autoFire) return;

    this.player.weapons.forEach(pw => {
      const def = WEAPONS[pw.id];
      const fireInterval = 1 / (def.baseFireRate * this.player.stats.attackSpeedMultiplier);
      pw.lastFired += dt;

      if (pw.lastFired >= fireInterval) {
        pw.lastFired = 0;
        this.fireWeapon(pw.id, pw.level);
      }
    });
  }

  private fireWeapon(id: WeaponId, level: number) {
    const def = WEAPONS[id];
    let count = def.baseProjectiles + this.player.stats.projectileCountBonus;
    let damage = def.baseDamage * (1 + (level - 1) * 0.25) * this.player.stats.damageMultiplier;
    let speed = def.baseSpeed * this.player.stats.projectileSpeedMultiplier;
    let pierce = def.basePierce + this.player.stats.projectilePierceBonus;

    if (level >= 3) count += 1;
    if (level >= 5) {
      count += 1;
      damage *= 1.35;
    }

    soundManager.playShoot(id);

    const baseAngle = this.player.angle;
    const spread = def.spread;

    for (let i = 0; i < count; i++) {
      const angleOffset = count === 1 ? 0 : (i - (count - 1) / 2) * spread;
      const finalAngle = baseAngle + angleOffset + (Math.random() - 0.5) * 0.04;
      this.spawnPlayerProjectile(this.player.x, this.player.y, finalAngle, damage, speed, def.color, id, pierce);
    }

    // Muzzle flash particle
    this.particles.push({
      x: this.player.x + Math.cos(this.player.angle) * 22,
      y: this.player.y + Math.sin(this.player.angle) * 22,
      vx: Math.cos(this.player.angle) * 60,
      vy: Math.sin(this.player.angle) * 60,
      size: 10,
      color: def.color,
      alpha: 1.0,
      life: 0.1,
      maxLife: 0.1,
      shape: 'spark',
      fadeSpeed: 8.0,
      shrinkSpeed: 20,
      glow: true,
    });
  }

  private spawnPlayerProjectile(
    x: number, y: number, angle: number, damage: number, speed: number, 
    color: string, weaponId: WeaponId, pierce: number
  ) {
    const isCrit = Math.random() < this.player.stats.critChance;
    const finalDamage = isCrit ? damage * this.player.stats.critMultiplier : damage;

    const proj: Projectile = {
      id: Math.random().toString(),
      x: x + Math.cos(angle) * 15,
      y: y + Math.sin(angle) * 15,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: weaponId === 'vortex' ? 24 : weaponId === 'railgun' ? 7 : weaponId === 'shotgun' ? 5 : 6,
      damage: finalDamage,
      isCrit,
      isPlayer: true,
      pierce,
      hitEnemies: new Set(),
      color,
      glowColor: color,
      life: weaponId === 'vortex' ? 3.5 : weaponId === 'railgun' ? 1.2 : 2.0,
      maxLife: weaponId === 'vortex' ? 3.5 : weaponId === 'railgun' ? 1.2 : 2.0,
      weaponId,
      trail: [],
      homing: weaponId === 'missiles',
      isExplosive: weaponId === 'missiles',
      explosionRadius: weaponId === 'missiles' ? 65 : 0,
      chainCount: weaponId === 'lightning' ? 3 : 0,
    };

    this.projectiles.push(proj);
  }

  // Projectiles Update
  private updateProjectiles(dt: number) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;

      // Homing missile logic
      if (p.homing && p.isPlayer) {
        const target = this.getClosestEnemyTo(p.x, p.y);
        if (target) {
          const targetAngle = Math.atan2(target.y - p.y, target.x - p.x);
          const curAngle = Math.atan2(p.vy, p.vx);
          let diff = targetAngle - curAngle;
          while (diff < -Math.PI) diff += Math.PI * 2;
          while (diff > Math.PI) diff -= Math.PI * 2;
          const newAngle = curAngle + diff * 0.15;
          const spd = Math.hypot(p.vx, p.vy);
          p.vx = Math.cos(newAngle) * spd;
          p.vy = Math.sin(newAngle) * spd;
        }
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Save trail
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 5) p.trail.shift();

      // Check collision with obstacles
      if (this.isPointInsideObstacle(p.x, p.y) && p.weaponId !== 'railgun') {
        p.life = 0;
      }

      // Check hits
      if (p.isPlayer) {
        for (const enemy of this.enemies) {
          if (p.hitEnemies.has(enemy.id)) continue;
          const dist = Math.hypot(enemy.x - p.x, enemy.y - p.y);
          if (dist < enemy.radius + p.radius) {
            this.hitEnemy(enemy, p);
            p.hitEnemies.add(enemy.id);
            p.pierce -= 1;

            if (p.chainCount && p.chainCount > 0) {
              this.triggerLightningChain(enemy, p.damage * 0.75, p.chainCount - 1);
            }

            if (p.isExplosive && p.explosionRadius) {
              this.createExplosion(p.x, p.y, p.explosionRadius, p.damage * 0.8, p.color);
            }

            if (p.pierce <= 0) {
              p.life = 0;
              break;
            }
          }
        }
      } else {
        // Enemy projectile hits player
        const dist = Math.hypot(this.player.x - p.x, this.player.y - p.y);
        if (dist < this.player.radius + p.radius) {
          this.damagePlayer(p.damage);
          p.life = 0;
        }
      }

      if (p.life <= 0) {
        this.projectiles.splice(i, 1);
      }
    }
  }

  private triggerLightningChain(sourceEnemy: Enemy, damage: number, chainsLeft: number) {
    let closestOther: Enemy | null = null;
    let minDist = 220;

    for (const other of this.enemies) {
      if (other.id === sourceEnemy.id) continue;
      const d = Math.hypot(other.x - sourceEnemy.x, other.y - sourceEnemy.y);
      if (d < minDist) {
        minDist = d;
        closestOther = other;
      }
    }

    if (closestOther) {
      // Visual beam
      this.particles.push({
        x: (sourceEnemy.x + closestOther.x) / 2,
        y: (sourceEnemy.y + closestOther.y) / 2,
        vx: 0,
        vy: 0,
        size: minDist,
        color: '#a855f7',
        alpha: 1.0,
        life: 0.15,
        maxLife: 0.15,
        shape: 'spark',
        fadeSpeed: 6.0,
        shrinkSpeed: 0,
        glow: true,
      });

      this.hitEnemy(closestOther, {
        damage,
        isCrit: false,
        x: closestOther.x,
        y: closestOther.y,
      } as Projectile);

      if (chainsLeft > 0) {
        this.triggerLightningChain(closestOther, damage * 0.8, chainsLeft - 1);
      }
    }
  }

  private createExplosion(x: number, y: number, radius: number, damage: number, color: string, isOrbital: boolean = false) {
    soundManager.playExplosion(isOrbital);
    this.triggerScreenShake(isOrbital ? 8 : 4, 0.2);

    // Visual shockwave
    this.particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      size: 15,
      color,
      alpha: 0.9,
      life: 0.35,
      maxLife: 0.35,
      shape: 'shockwave',
      fadeSpeed: 2.5,
      shrinkSpeed: -radius * 4,
      glow: true,
    });

    // Sparks
    for (let i = 0; i < 18; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 180;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        size: 3 + Math.random() * 4,
        color,
        alpha: 1.0,
        life: 0.4,
        maxLife: 0.4,
        shape: 'spark',
        fadeSpeed: 2.2,
        shrinkSpeed: 5,
        glow: true,
      });
    }

    // Damage enemies in radius
    for (const enemy of this.enemies) {
      const dist = Math.hypot(enemy.x - x, enemy.y - y);
      if (dist < radius + enemy.radius) {
        this.hitEnemy(enemy, {
          damage,
          isCrit: false,
          x,
          y,
        } as Projectile);
      }
    }
  }

  private hitEnemy(enemy: Enemy, projectile: Projectile) {
    enemy.health -= projectile.damage;
    enemy.hitFlashTimer = 0.12;
    this.player.damageDealt += Math.round(projectile.damage);

    // Charge ultimate
    this.player.ultCharge = Math.min(this.player.ultMaxCharge, this.player.ultCharge + 1.2);

    soundManager.playHit();
    if (projectile.isCrit) {
      soundManager.playCrit();
      storageManager.updateAchievementProgress('crit_master', 1);
    }

    // Spawn floating damage text
    if (this.showDamageNumbers) {
      this.floatingTexts.push({
        id: Math.random().toString(),
        x: enemy.x + (Math.random() - 0.5) * 16,
        y: enemy.y - enemy.radius - 8,
        text: projectile.isCrit ? `${Math.round(projectile.damage)}!` : `${Math.round(projectile.damage)}`,
        color: projectile.isCrit ? '#f59e0b' : '#38bdf8',
        size: projectile.isCrit ? 18 : 13,
        alpha: 1.0,
        life: 0.65,
        vy: -45,
        isCrit: projectile.isCrit,
      });
    }

    // Impact sparks
    for (let s = 0; s < 4; s++) {
      const ang = Math.random() * Math.PI * 2;
      this.particles.push({
        x: enemy.x,
        y: enemy.y,
        vx: Math.cos(ang) * (40 + Math.random() * 80),
        vy: Math.sin(ang) * (40 + Math.random() * 80),
        size: 3,
        color: enemy.color,
        alpha: 1.0,
        life: 0.25,
        maxLife: 0.25,
        shape: 'spark',
        fadeSpeed: 4.0,
        shrinkSpeed: 8,
      });
    }

    // Check enemy death
    if (enemy.health <= 0) {
      this.killEnemy(enemy);
    }
  }

  private killEnemy(enemy: Enemy) {
    this.player.kills += 1;

    // Boss handling
    if (enemy.isBoss) {
      soundManager.playExplosion(true);
      this.triggerScreenShake(14, 0.6);
      this.activeBoss = null;
      soundManager.setBossMusic(false);
      this.callbacks.onBossDefeated(enemy.name);

      // Huge coin and health drop
      this.spawnPickup(enemy.x, enemy.y, 'coin', 25);
      this.spawnPickup(enemy.x - 20, enemy.y, 'coin', 25);
      this.spawnPickup(enemy.x + 20, enemy.y, 'coin', 25);
      this.spawnPickup(enemy.x, enemy.y - 20, 'health', 40);
      this.spawnPickup(enemy.x, enemy.y + 20, 'magnet', 1);

      // Check boss achievements
      if (enemy.type === 'boss_titan') storageManager.updateAchievementProgress('boss_hunter', 1);
      if (enemy.type === 'boss_overlord') storageManager.updateAchievementProgress('boss_overlord', 1);
    } else {
      soundManager.playExplosion(false);

      // Spawn pickups
      this.spawnPickup(enemy.x, enemy.y, 'xp', enemy.xpValue);
      if (Math.random() < 0.22) {
        this.spawnPickup(enemy.x, enemy.y, 'coin', enemy.coinValue);
      }
      if (Math.random() < 0.04) {
        this.spawnPickup(enemy.x, enemy.y, 'health', 35);
      }
      if (Math.random() < 0.02) {
        this.spawnPickup(enemy.x, enemy.y, 'shield', 40);
      }
      if (Math.random() < 0.012) {
        this.spawnPickup(enemy.x, enemy.y, 'magnet', 1);
      }
      if (Math.random() < 0.008) {
        this.spawnPickup(enemy.x, enemy.y, 'nuke', 1);
      }
    }

    // Death explosion particles
    const particleCount = enemy.isBoss ? 45 : 12;
    for (let p = 0; p < particleCount; p++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 30 + Math.random() * (enemy.isBoss ? 240 : 120);
      this.particles.push({
        x: enemy.x,
        y: enemy.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 3 + Math.random() * 4,
        color: enemy.color,
        alpha: 1.0,
        life: 0.45,
        maxLife: 0.45,
        shape: 'spark',
        fadeSpeed: 2.0,
        shrinkSpeed: 5,
        glow: true,
      });
    }

    // Remove from array
    const idx = this.enemies.findIndex(e => e.id === enemy.id);
    if (idx !== -1) this.enemies.splice(idx, 1);
  }

  // Enemies AI Update
  private updateEnemies(dt: number) {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.hitFlashTimer > 0) e.hitFlashTimer -= dt;

      const dx = this.player.x - e.x;
      const dy = this.player.y - e.y;
      const dist = Math.hypot(dx, dy);
      e.angle = Math.atan2(dy, dx);

      // AI Behaviors
      switch (e.type) {
        case 'chaser': {
          e.vx = (dx / dist) * e.speed;
          e.vy = (dy / dist) * e.speed;
          break;
        }
        case 'stalker': {
          // Lunges forward when close
          e.specialTimer += dt;
          if (dist < 180 && e.specialTimer > 3.0) {
            e.specialTimer = 0;
            e.vx = (dx / dist) * e.speed * 2.8;
            e.vy = (dy / dist) * e.speed * 2.8;
          } else {
            e.vx = (dx / dist) * e.speed;
            e.vy = (dy / dist) * e.speed;
          }
          break;
        }
        case 'brute': {
          // Slow tank, periodically causes ground shock
          e.vx = (dx / dist) * e.speed;
          e.vy = (dy / dist) * e.speed;
          e.specialTimer += dt;
          if (e.specialTimer > 4.5 && dist < 220) {
            e.specialTimer = 0;
            this.createEnemyGroundPound(e.x, e.y, 140, 22);
          }
          break;
        }
        case 'sniper': {
          // Keeps distance between 250 and 450
          if (dist < 260) {
            e.vx = -(dx / dist) * e.speed;
            e.vy = -(dy / dist) * e.speed;
          } else if (dist > 420) {
            e.vx = (dx / dist) * e.speed;
            e.vy = (dy / dist) * e.speed;
          } else {
            e.vx *= 0.8;
            e.vy *= 0.8;
          }

          e.shootTimer += dt;
          if (e.shootTimer >= e.shootCooldown && dist < 500) {
            e.shootTimer = 0;
            this.spawnEnemyProjectile(e.x, e.y, e.angle, 18, 480, '#ef4444', 5);
          }
          break;
        }
        case 'kamikaze': {
          // Rushes player, detonates when within radius
          e.vx = (dx / dist) * e.speed;
          e.vy = (dy / dist) * e.speed;
          if (dist < 40) {
            this.createExplosion(e.x, e.y, 90, 35, '#f59e0b');
            this.damagePlayer(32);
            e.health = 0;
            this.killEnemy(e);
            continue;
          }
          break;
        }
        case 'boss_titan':
        case 'boss_overlord':
        case 'boss_dreadnought': {
          this.updateBossAI(e, dt, dx, dy, dist);
          break;
        }
      }

      e.x += e.vx * dt;
      e.y += e.vy * dt;

      this.resolveObstacleCollisions(e, e.radius);

      // Enemy to Player Melee Contact
      if (dist < e.radius + this.player.radius) {
        this.damagePlayer(e.damage * dt);
      }
    }
  }

  private updateBossAI(boss: Enemy, dt: number, dx: number, dy: number, dist: number) {
    boss.specialTimer += dt;
    boss.shootTimer += dt;

    // Movement
    if (dist > 220) {
      boss.vx = (dx / dist) * boss.speed;
      boss.vy = (dy / dist) * boss.speed;
    } else {
      boss.vx *= 0.9;
      boss.vy *= 0.9;
    }

    // Attack 1: Gatling bullet barrage
    if (boss.shootTimer >= boss.shootCooldown) {
      boss.shootTimer = 0;
      for (let i = -2; i <= 2; i++) {
        const spreadAngle = boss.angle + i * 0.18;
        this.spawnEnemyProjectile(boss.x, boss.y, spreadAngle, 14, 380, '#ec4899', 6);
      }
    }

    // Attack 2: Ring nova shockwave every 5.5s
    if (boss.specialTimer >= 5.5) {
      boss.specialTimer = 0;
      this.triggerScreenShake(8, 0.3);
      for (let i = 0; i < 16; i++) {
        const ringAngle = (i / 16) * Math.PI * 2;
        this.spawnEnemyProjectile(boss.x, boss.y, ringAngle, 16, 320, '#ef4444', 7);
      }
    }
  }

  private createEnemyGroundPound(x: number, y: number, radius: number, damage: number) {
    this.triggerScreenShake(6, 0.25);
    this.particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      size: 20,
      color: '#f59e0b',
      alpha: 1.0,
      life: 0.4,
      maxLife: 0.4,
      shape: 'shockwave',
      fadeSpeed: 2.0,
      shrinkSpeed: -radius * 3,
      glow: true,
    });

    const dist = Math.hypot(this.player.x - x, this.player.y - y);
    if (dist < radius + this.player.radius) {
      this.damagePlayer(damage);
    }
  }

  private spawnEnemyProjectile(x: number, y: number, angle: number, damage: number, speed: number, color: string, radius: number) {
    this.projectiles.push({
      id: Math.random().toString(),
      x: x + Math.cos(angle) * 20,
      y: y + Math.sin(angle) * 20,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius,
      damage,
      isCrit: false,
      isPlayer: false,
      pierce: 1,
      hitEnemies: new Set(),
      color,
      glowColor: color,
      life: 3.5,
      maxLife: 3.5,
      trail: [],
    });
  }

  // Pickups
  private spawnPickup(x: number, y: number, type: Pickup['type'], value: number) {
    let color = '#06b6d4';
    if (type === 'coin') color = '#f59e0b';
    if (type === 'health') color = '#10b981';
    if (type === 'shield') color = '#3b82f6';
    if (type === 'magnet') color = '#a855f7';
    if (type === 'nuke') color = '#ec4899';

    this.pickups.push({
      id: Math.random().toString(),
      type,
      x: x + (Math.random() - 0.5) * 20,
      y: y + (Math.random() - 0.5) * 20,
      value,
      radius: type === 'coin' ? 10 : 8,
      color,
      floatOffset: Math.random() * Math.PI * 2,
      pulseTimer: 0,
    });
  }

  private updatePickups(dt: number) {
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      p.pulseTimer += dt * 3;

      const dx = this.player.x - p.x;
      const dy = this.player.y - p.y;
      const dist = Math.hypot(dx, dy);

      // Magnetic pull
      if (dist < this.player.stats.magnetRange) {
        const pullSpeed = 450 * (1 - dist / this.player.stats.magnetRange) + 150;
        p.x += (dx / dist) * pullSpeed * dt;
        p.y += (dy / dist) * pullSpeed * dt;
      }

      // Collect item
      if (dist < this.player.radius + p.radius) {
        this.collectPickup(p);
        this.pickups.splice(i, 1);
      }
    }
  }

  private collectPickup(p: Pickup) {
    switch (p.type) {
      case 'xp': {
        this.player.xp += p.value;
        soundManager.playXpPickup();
        if (this.player.xp >= this.player.xpToNext) {
          this.triggerLevelUp();
        }
        break;
      }
      case 'coin': {
        const coinsEarned = Math.round(p.value * this.player.stats.coinMultiplier);
        this.player.coins += coinsEarned;
        storageManager.addCoins(coinsEarned);
        soundManager.playCoinPickup();
        break;
      }
      case 'health': {
        this.player.health = Math.min(this.player.stats.maxHealth, this.player.health + p.value);
        soundManager.playXpPickup();
        break;
      }
      case 'shield': {
        this.player.shield = Math.min(this.player.stats.maxShield, this.player.shield + p.value);
        soundManager.playXpPickup();
        break;
      }
      case 'magnet': {
        // Vacuum all pickups to player
        this.pickups.forEach(item => {
          const mdx = this.player.x - item.x;
          const mdy = this.player.y - item.y;
          const d = Math.hypot(mdx, mdy);
          item.x += (mdx / (d || 1)) * 1200;
          item.y += (mdy / (d || 1)) * 1200;
        });
        soundManager.playCoinPickup();
        break;
      }
      case 'nuke': {
        // EMP screen wipe
        soundManager.playUltimate();
        this.triggerScreenShake(12, 0.4);
        this.enemies.forEach(e => {
          if (!e.isBoss) {
            e.health = 0;
            this.killEnemy(e);
          } else {
            e.health -= 200;
          }
        });
        break;
      }
    }
  }

  private triggerLevelUp() {
    this.player.level += 1;
    this.player.xp -= this.player.xpToNext;
    this.player.xpToNext = Math.round(this.player.xpToNext * 1.32 + 25);
    soundManager.playLevelUp();
    this.pause();
    this.callbacks.onLevelUp();
  }

  // Damage Player
  public damagePlayer(rawDamage: number) {
    if (this.player.invulnerableTimer > 0 || this.player.isDashing) return;

    // Apply armor damage reduction
    const effectiveDamage = Math.max(1, rawDamage * (1 - this.player.stats.armor));
    this.player.lastHitTime = this.gameTime;

    // Absorb with shield first
    if (this.player.shield > 0) {
      if (this.player.shield >= effectiveDamage) {
        this.player.shield -= effectiveDamage;
      } else {
        const remaining = effectiveDamage - this.player.shield;
        this.player.shield = 0;
        this.player.health -= remaining;
      }
    } else {
      this.player.health -= effectiveDamage;
    }

    soundManager.playPlayerHurt();
    this.triggerScreenShake(5, 0.2);

    if (this.showDamageNumbers) {
      this.floatingTexts.push({
        id: Math.random().toString(),
        x: this.player.x + (Math.random() - 0.5) * 12,
        y: this.player.y - this.player.radius - 12,
        text: `-${Math.round(effectiveDamage)}`,
        color: '#ef4444',
        size: 16,
        alpha: 1.0,
        life: 0.6,
        vy: -40,
      });
    }

    // Check Death or Revive
    if (this.player.health <= 0) {
      if (this.player.stats.revives > 0) {
        this.player.stats.revives -= 1;
        this.player.health = this.player.stats.maxHealth * 0.6;
        this.player.shield = this.player.stats.maxShield;
        this.player.invulnerableTimer = 2.5;
        soundManager.playUltimate();
        this.triggerScreenShake(12, 0.5);

        // Wipe close enemies
        this.enemies.forEach(e => {
          const dist = Math.hypot(e.x - this.player.x, e.y - this.player.y);
          if (dist < 350) e.health -= 150;
        });
      } else {
        this.handlePlayerDeath();
      }
    }
  }

  private handlePlayerDeath() {
    this.stop();
    const summary: RunSummary = {
      kills: this.player.kills,
      damageDealt: this.player.damageDealt,
      timeSurvived: this.player.timeSurvived,
      coinsEarned: this.player.coins,
      levelReached: this.player.level,
      bossesDefeated: this.player.kills > 10 ? Math.floor(this.player.timeSurvived / 180) : 0,
      mapId: this.currentMap.id,
      characterId: this.player.characterId,
      mode: this.mode,
      victory: false,
      weapons: this.player.weapons.map(w => ({ id: w.id, level: w.level })),
    };
    storageManager.recordRun(summary);
    this.callbacks.onGameOver(summary);
  }

  // Particles & Floating Text
  private updateParticles(dt: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.alpha = Math.max(0, p.alpha - p.fadeSpeed * dt);
      p.size = Math.max(0, p.size - p.shrinkSpeed * dt);
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.life <= 0 || p.alpha <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  private updateFloatingTexts(dt: number) {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const t = this.floatingTexts[i];
      t.life -= dt;
      t.y += t.vy * dt;
      t.alpha = Math.max(0, t.life / 0.65);

      if (t.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  // Spawning System
  private updateSpawning(dt: number) {
    this.spawnTimer += dt;
    // Faster spawning as time advances
    this.spawnInterval = Math.max(0.35, 1.2 - (this.gameTime / 600) * 0.7);

    if (this.spawnTimer >= this.spawnInterval) {
      this.spawnTimer = 0;
      this.spawnEnemyWave();
    }

    // Boss spawns in Survival and Endless
    const minutes = Math.floor(this.gameTime / 60);
    const bossMilestones = [3, 7, 12, 18];

    bossMilestones.forEach(m => {
      if (minutes >= m && !this.bossSpawnedTimers.has(m)) {
        this.bossSpawnedTimers.add(m);
        this.spawnBoss(m);
      }
    });

    // Victory check for Survival Mode (survive 20 minutes)
    if (this.mode === 'survival' && this.gameTime >= 1200) {
      this.stop();
      const summary: RunSummary = {
        kills: this.player.kills,
        damageDealt: this.player.damageDealt,
        timeSurvived: this.player.timeSurvived,
        coinsEarned: this.player.coins + 500, // bonus for victory
        levelReached: this.player.level,
        bossesDefeated: 4,
        mapId: this.currentMap.id,
        characterId: this.player.characterId,
        mode: this.mode,
        victory: true,
        weapons: this.player.weapons.map(w => ({ id: w.id, level: w.level })),
      };
      storageManager.recordRun(summary);
      this.callbacks.onGameOver(summary);
    }
  }

  private spawnEnemyWave() {
    const maxEnemies = 90;
    if (this.enemies.length >= maxEnemies) return;

    // Pick spawn position outside view
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.max(this.canvas.width, this.canvas.height) * 0.7;
    const spawnX = this.player.x + Math.cos(angle) * distance;
    const spawnY = this.player.y + Math.sin(angle) * distance;

    const timeMin = this.gameTime / 60;
    const hpScale = (1 + timeMin * 0.35) * this.currentMap.difficultyModifier;
    const dmgScale = (1 + timeMin * 0.25) * this.currentMap.difficultyModifier;

    // Determine enemy type based on time
    let type: EnemyAIType = 'chaser';
    const roll = Math.random();

    if (timeMin > 1.0 && roll < 0.25) type = 'stalker';
    else if (timeMin > 2.0 && roll < 0.45) type = 'sniper';
    else if (timeMin > 3.0 && roll < 0.65) type = 'brute';
    else if (timeMin > 4.0 && roll < 0.82) type = 'kamikaze';

    let hp = 45 * hpScale;
    let spd = 160;
    let radius = 14;
    let color = '#ec4899'; // pink crawler
    let damage = 12 * dmgScale;
    let xp = 10;
    let coin = 3;

    if (type === 'stalker') {
      hp = 65 * hpScale;
      spd = 210;
      radius = 16;
      color = '#06b6d4';
      damage = 18 * dmgScale;
      xp = 18;
      coin = 5;
    } else if (type === 'sniper') {
      hp = 50 * hpScale;
      spd = 140;
      radius = 15;
      color = '#ef4444';
      damage = 15 * dmgScale;
      xp = 22;
      coin = 6;
    } else if (type === 'brute') {
      hp = 220 * hpScale;
      spd = 110;
      radius = 24;
      color = '#f59e0b';
      damage = 28 * dmgScale;
      xp = 45;
      coin = 12;
    } else if (type === 'kamikaze') {
      hp = 35 * hpScale;
      spd = 230;
      radius = 12;
      color = '#eab308';
      damage = 30 * dmgScale;
      xp = 15;
      coin = 4;
    }

    this.enemies.push({
      id: Math.random().toString(),
      name: type.toUpperCase(),
      type,
      x: spawnX,
      y: spawnY,
      vx: 0,
      vy: 0,
      radius,
      health: hp,
      maxHealth: hp,
      speed: spd,
      baseSpeed: spd,
      damage,
      xpValue: xp,
      coinValue: coin,
      color,
      secondaryColor: '#ffffff',
      shootCooldown: 2.2,
      shootTimer: 0,
      specialTimer: 0,
      isBoss: false,
      angle: 0,
      hitFlashTimer: 0,
    });
  }

  private spawnBoss(milestoneMinute: number) {
    let bossType: EnemyAIType = 'boss_titan';
    let bossName = 'CYBER-MECH TITAN';
    let bossHp = 3500 * this.currentMap.difficultyModifier;
    let bossColor = '#ef4444';

    if (milestoneMinute >= 7) {
      bossType = 'boss_overlord';
      bossName = 'BIO-SYNTH OVERLORD';
      bossHp = 6500 * this.currentMap.difficultyModifier;
      bossColor = '#a855f7';
    } else if (milestoneMinute >= 12) {
      bossType = 'boss_dreadnought';
      bossName = 'QUANTUM DREADNOUGHT';
      bossHp = 11000 * this.currentMap.difficultyModifier;
      bossColor = '#06b6d4';
    }

    const angle = Math.random() * Math.PI * 2;
    const distance = 550;
    const boss: Enemy = {
      id: Math.random().toString(),
      name: bossName,
      type: bossType,
      x: this.player.x + Math.cos(angle) * distance,
      y: this.player.y + Math.sin(angle) * distance,
      vx: 0,
      vy: 0,
      radius: 42,
      health: bossHp,
      maxHealth: bossHp,
      speed: 95,
      baseSpeed: 95,
      damage: 35,
      xpValue: 200,
      coinValue: 75,
      color: bossColor,
      secondaryColor: '#f59e0b',
      shootCooldown: 1.8,
      shootTimer: 0,
      specialTimer: 0,
      isBoss: true,
      bossPhase: 1,
      bossMaxPhases: 3,
      angle: 0,
      hitFlashTimer: 0,
    };

    this.activeBoss = boss;
    this.enemies.push(boss);

    soundManager.playBossWarning();
    soundManager.setBossMusic(true);
    this.triggerScreenShake(10, 0.6);
    this.callbacks.onBossSpawn(bossName);
  }

  // Hazards & Obstacles
  private checkMapHazards(dt: number) {
    for (const h of this.currentMap.hazards) {
      h.pulse = (h.pulse + dt * 2.5) % (Math.PI * 2);
      const dist = Math.hypot(this.player.x - h.x, this.player.y - h.y);
      if (dist < h.radius + this.player.radius) {
        this.damagePlayer(h.damage * dt);
      }
    }
  }

  private resolveObstacleCollisions(entity: { x: number; y: number; vx: number; vy: number }, radius: number) {
    for (const obs of this.currentMap.obstacles) {
      const minX = obs.x - obs.width / 2 - radius;
      const maxX = obs.x + obs.width / 2 + radius;
      const minY = obs.y - obs.height / 2 - radius;
      const maxY = obs.y + obs.height / 2 + radius;

      if (entity.x > minX && entity.x < maxX && entity.y > minY && entity.y < maxY) {
        // Push out on closest axis
        const overlapL = entity.x - minX;
        const overlapR = maxX - entity.x;
        const overlapT = entity.y - minY;
        const overlapB = maxY - entity.y;

        const minOverlap = Math.min(overlapL, overlapR, overlapT, overlapB);
        if (minOverlap === overlapL) { entity.x = minX; entity.vx = 0; }
        else if (minOverlap === overlapR) { entity.x = maxX; entity.vx = 0; }
        else if (minOverlap === overlapT) { entity.y = minY; entity.vy = 0; }
        else { entity.y = maxY; entity.vy = 0; }
      }
    }
  }

  private isPointInsideObstacle(x: number, y: number): boolean {
    for (const obs of this.currentMap.obstacles) {
      if (
        x >= obs.x - obs.width / 2 &&
        x <= obs.x + obs.width / 2 &&
        y >= obs.y - obs.height / 2 &&
        y <= obs.y + obs.height / 2
      ) {
        return true;
      }
    }
    return false;
  }

  private triggerScreenShake(intensity: number, duration: number) {
    if (!this.enableScreenShake) return;
    this.screenShake.intensity = intensity;
    this.screenShake.timer = duration;
  }

  private getClosestEnemy(): Enemy | null {
    let closest: Enemy | null = null;
    let minDist = 750;
    for (const e of this.enemies) {
      const d = Math.hypot(e.x - this.player.x, e.y - this.player.y);
      if (d < minDist) {
        minDist = d;
        closest = e;
      }
    }
    return closest;
  }

  private getClosestEnemyTo(x: number, y: number): Enemy | null {
    let closest: Enemy | null = null;
    let minDist = 600;
    for (const e of this.enemies) {
      const d = Math.hypot(e.x - x, e.y - y);
      if (d < minDist) {
        minDist = d;
        closest = e;
      }
    }
    return closest;
  }

  // ==========================================
  // RENDERING LOGIC
  // ==========================================
  private render() {
    this.ctx.save();

    // Clear
    this.ctx.fillStyle = this.currentMap.ambientColor;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Apply screen shake & camera transform
    let shakeX = 0;
    let shakeY = 0;
    if (this.screenShake.timer > 0) {
      shakeX = (Math.random() - 0.5) * this.screenShake.intensity * 2;
      shakeY = (Math.random() - 0.5) * this.screenShake.intensity * 2;
    }

    this.ctx.translate(-this.camera.x + shakeX, -this.camera.y + shakeY);

    // 1. Grid & Map Background
    this.renderGrid();

    // 2. Obstacles & Hazards
    this.renderMapElements();

    // 3. Pickups
    this.renderPickups();

    // 4. Particles (Bottom layer)
    this.renderParticles();

    // 5. Enemies
    this.renderEnemies();

    // 6. Projectiles
    this.renderProjectiles();

    // 7. Player
    this.renderPlayer();

    // 8. Floating text
    this.renderFloatingTexts();

    this.ctx.restore();
  }

  private renderGrid() {
    const gridSize = 64;
    const startX = Math.floor(this.camera.x / gridSize) * gridSize;
    const startY = Math.floor(this.camera.y / gridSize) * gridSize;
    const endX = startX + this.canvas.width + gridSize * 2;
    const endY = startY + this.canvas.height + gridSize * 2;

    this.ctx.strokeStyle = this.currentMap.gridColor;
    this.ctx.lineWidth = 1;
    this.ctx.beginPath();

    for (let x = startX; x <= endX; x += gridSize) {
      this.ctx.moveTo(x, startY);
      this.ctx.lineTo(x, endY);
    }
    for (let y = startY; y <= endY; y += gridSize) {
      this.ctx.moveTo(startX, y);
      this.ctx.lineTo(endX, y);
    }
    this.ctx.stroke();
  }

  private renderMapElements() {
    // Hazards
    for (const h of this.currentMap.hazards) {
      const pulseSize = h.radius + Math.sin(h.pulse) * 6;
      this.ctx.fillStyle = h.type === 'electric' ? 'rgba(6, 182, 212, 0.15)' : 'rgba(16, 185, 129, 0.15)';
      this.ctx.strokeStyle = h.type === 'electric' ? '#06b6d4' : '#10b981';
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(h.x, h.y, pulseSize, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.stroke();

      // Warning hazard icon in center
      this.ctx.fillStyle = '#ffffff';
      this.ctx.font = '10px Orbitron';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('⚡ HAZARD', h.x, h.y + 4);
    }

    // Obstacles
    for (const obs of this.currentMap.obstacles) {
      const rx = obs.x - obs.width / 2;
      const ry = obs.y - obs.height / 2;

      // Glow outline
      this.ctx.shadowColor = obs.color;
      this.ctx.shadowBlur = 10;
      this.ctx.fillStyle = '#0a0f1d';
      this.ctx.fillRect(rx, ry, obs.width, obs.height);

      this.ctx.strokeStyle = obs.color;
      this.ctx.lineWidth = 2;
      this.ctx.strokeRect(rx, ry, obs.width, obs.height);

      // Inner cyber diagonal stripes
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      this.ctx.lineWidth = 1;
      this.ctx.beginPath();
      this.ctx.moveTo(rx, ry);
      this.ctx.lineTo(rx + obs.width, ry + obs.height);
      this.ctx.moveTo(rx + obs.width, ry);
      this.ctx.lineTo(rx, ry + obs.height);
      this.ctx.stroke();

      this.ctx.shadowBlur = 0;
    }
  }

  private renderPickups() {
    for (const p of this.pickups) {
      this.ctx.save();
      this.ctx.translate(p.x, p.y + Math.sin(p.pulseTimer + p.floatOffset) * 3);

      this.ctx.shadowColor = p.color;
      this.ctx.shadowBlur = 12;
      this.ctx.fillStyle = p.color;

      if (p.type === 'xp') {
        // Glowing diamond
        this.ctx.beginPath();
        this.ctx.moveTo(0, -p.radius);
        this.ctx.lineTo(p.radius, 0);
        this.ctx.lineTo(0, p.radius);
        this.ctx.lineTo(-p.radius, 0);
        this.ctx.closePath();
        this.ctx.fill();
      } else if (p.type === 'coin') {
        // Glowing spinning coin
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '8px Orbitron';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('©', 0, 0);
      } else {
        // Star or circle with icon
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        this.ctx.fill();
      }

      this.ctx.restore();
    }
  }

  private renderParticles() {
    for (const p of this.particles) {
      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;
      this.ctx.strokeStyle = p.color;

      if (p.glow) {
        this.ctx.shadowColor = p.color;
        this.ctx.shadowBlur = 10;
      }

      if (p.shape === 'circle') {
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, Math.max(1, p.size), 0, Math.PI * 2);
        this.ctx.fill();
      } else if (p.shape === 'spark') {
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(p.x, p.y);
        this.ctx.lineTo(p.x - p.vx * 0.05, p.y - p.vy * 0.05);
        this.ctx.stroke();
      } else if (p.shape === 'shockwave') {
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, Math.max(1, p.size), 0, Math.PI * 2);
        this.ctx.stroke();
      }

      this.ctx.restore();
    }
  }

  private renderEnemies() {
    for (const e of this.enemies) {
      this.ctx.save();
      this.ctx.translate(e.x, e.y);
      this.ctx.rotate(e.angle);

      // Hit flash white
      const fillColor = e.hitFlashTimer > 0 ? '#ffffff' : e.color;

      this.ctx.shadowColor = e.color;
      this.ctx.shadowBlur = e.isBoss ? 20 : 8;

      if (e.isBoss) {
        // Massive hexagonal mechanical boss
        this.ctx.fillStyle = '#111827';
        this.ctx.strokeStyle = fillColor;
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const px = Math.cos(a) * e.radius;
          const py = Math.sin(a) * e.radius;
          if (i === 0) this.ctx.moveTo(px, py);
          else this.ctx.lineTo(px, py);
        }
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // Glowing core
        this.ctx.fillStyle = fillColor;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, e.radius * 0.45, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        // Grunt / Stalker / Brute Cyber Silhouette
        this.ctx.fillStyle = fillColor;
        this.ctx.beginPath();
        this.ctx.moveTo(e.radius, 0);
        this.ctx.lineTo(-e.radius * 0.8, -e.radius * 0.7);
        this.ctx.lineTo(-e.radius * 0.4, 0);
        this.ctx.lineTo(-e.radius * 0.8, e.radius * 0.7);
        this.ctx.closePath();
        this.ctx.fill();
      }

      this.ctx.restore();

      // Mini Health Bar for non-bosses
      if (!e.isBoss && e.health < e.maxHealth) {
        const barW = e.radius * 1.8;
        const barH = 4;
        const barX = e.x - barW / 2;
        const barY = e.y - e.radius - 8;

        this.ctx.fillStyle = 'rgba(0,0,0,0.6)';
        this.ctx.fillRect(barX, barY, barW, barH);
        this.ctx.fillStyle = '#ef4444';
        this.ctx.fillRect(barX, barY, barW * (e.health / e.maxHealth), barH);
      }
    }
  }

  private renderProjectiles() {
    for (const p of this.projectiles) {
      this.ctx.save();

      this.ctx.shadowColor = p.glowColor;
      this.ctx.shadowBlur = 10;
      this.ctx.fillStyle = p.color;

      // Render Trail
      if (p.trail.length > 1) {
        this.ctx.strokeStyle = p.color;
        this.ctx.lineWidth = p.radius * 0.8;
        this.ctx.beginPath();
        for (let i = 0; i < p.trail.length; i++) {
          const pt = p.trail[i];
          if (i === 0) this.ctx.moveTo(pt.x, pt.y);
          else this.ctx.lineTo(pt.x, pt.y);
        }
        this.ctx.stroke();
      }

      // Projectile head
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.restore();
    }
  }

  private renderPlayer() {
    this.ctx.save();
    this.ctx.translate(this.player.x, this.player.y);

    // Shield Aura
    if (this.player.shield > 0) {
      this.ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, this.player.radius + 6, 0, Math.PI * 2);
      this.ctx.stroke();
    }

    // Dash / Invulnerable Flash
    if (this.player.invulnerableTimer > 0 && Math.floor(this.gameTime * 20) % 2 === 0) {
      this.ctx.globalAlpha = 0.4;
    }

    this.ctx.rotate(this.player.angle);

    // Glowing Chassis
    this.ctx.shadowColor = this.character.primaryColor;
    this.ctx.shadowBlur = 16;
    this.ctx.fillStyle = this.character.primaryColor;

    // Futuristic triangular agent ship / mech silhouette
    this.ctx.beginPath();
    this.ctx.moveTo(this.player.radius + 4, 0);
    this.ctx.lineTo(-this.player.radius, -this.player.radius * 0.85);
    this.ctx.lineTo(-this.player.radius * 0.5, 0);
    this.ctx.lineTo(-this.player.radius, this.player.radius * 0.85);
    this.ctx.closePath();
    this.ctx.fill();

    // Cockpit neon core
    this.ctx.fillStyle = '#ffffff';
    this.ctx.beginPath();
    this.ctx.arc(2, 0, 5, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.restore();
  }

  private renderFloatingTexts() {
    for (const t of this.floatingTexts) {
      this.ctx.save();
      this.ctx.globalAlpha = t.alpha;
      this.ctx.fillStyle = t.color;
      this.ctx.shadowColor = t.color;
      this.ctx.shadowBlur = t.isCrit ? 12 : 4;
      this.ctx.font = `${t.isCrit ? 'bold ' : ''}${t.size}px Orbitron`;
      this.ctx.textAlign = 'center';
      this.ctx.fillText(t.text, t.x, t.y);
      this.ctx.restore();
    }
  }
}
