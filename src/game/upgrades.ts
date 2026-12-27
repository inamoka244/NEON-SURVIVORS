import { UpgradeOption, Player, WeaponId, UpgradeRarity } from '../types/game';
import { WEAPONS } from './constants';

export function generateUpgradeOptions(player: Player): UpgradeOption[] {
  const options: UpgradeOption[] = [];
  const playerWeaponIds = player.weapons.map(w => w.id);

  // 1. Existing weapon upgrades
  player.weapons.forEach(pw => {
    const def = WEAPONS[pw.id];
    if (pw.level < 5) {
      const nextLvl = pw.level + 1;
      const rarity: UpgradeRarity = nextLvl === 5 ? 'legendary' : nextLvl >= 3 ? 'epic' : 'rare';
      options.push({
        id: `upgrade_${pw.id}_${nextLvl}`,
        title: `${def.name} Mk.${nextLvl}`,
        category: 'weapon_upgrade',
        rarity,
        weaponId: pw.id,
        weaponLevel: nextLvl,
        description: def.levelDescriptions[nextLvl - 1] || `Enhances ${def.name} combat potency`,
        iconName: 'Zap',
        apply: (p: Player) => {
          const w = p.weapons.find(x => x.id === pw.id);
          if (w) w.level = nextLvl;
        },
      });
    }
  });

  // 2. New weapons if less than max (e.g. 4)
  if (player.weapons.length < 4) {
    const allWeaponIds: WeaponId[] = ['blaster', 'smg', 'shotgun', 'railgun', 'lightning', 'missiles', 'vortex'];
    const unequipped = allWeaponIds.filter(id => !playerWeaponIds.includes(id));
    unequipped.forEach(id => {
      const def = WEAPONS[id];
      options.push({
        id: `new_weapon_${id}`,
        title: `INSTALL: ${def.name}`,
        category: 'weapon_new',
        rarity: 'epic',
        weaponId: id,
        weaponLevel: 1,
        description: def.description,
        iconName: 'PlusCircle',
        apply: (p: Player) => {
          p.weapons.push({ id, level: 1, lastFired: 0 });
        },
      });
    });
  }

  // 3. Stat Enhancements
  const statUpgrades: UpgradeOption[] = [
    {
      id: 'stat_damage_overcharge',
      title: 'Plasma Overcharge',
      category: 'stat',
      rarity: 'rare',
      description: '+15% Damage to all equipped weapons',
      iconName: 'Flame',
      apply: (p: Player) => {
        p.stats.damageMultiplier += 0.15;
      },
    },
    {
      id: 'stat_attack_speed',
      title: 'Neural Overclocking',
      category: 'stat',
      rarity: 'rare',
      description: '+14% Attack Speed across all weapons',
      iconName: 'Zap',
      apply: (p: Player) => {
        p.stats.attackSpeedMultiplier += 0.14;
      },
    },
    {
      id: 'stat_health_boost',
      title: 'Cyber-Biotic Core',
      category: 'stat',
      rarity: 'common',
      description: '+30 Max Health & instantly recovers 40 HP',
      iconName: 'Heart',
      apply: (p: Player) => {
        p.stats.maxHealth += 30;
        p.health = Math.min(p.stats.maxHealth, p.health + 40);
      },
    },
    {
      id: 'stat_shield_boost',
      title: 'Deflector Matrix',
      category: 'stat',
      rarity: 'rare',
      description: '+25 Max Shield & immediately restores 25 Shield',
      iconName: 'Shield',
      apply: (p: Player) => {
        p.stats.maxShield += 25;
        p.shield = Math.min(p.stats.maxShield, p.shield + 25);
      },
    },
    {
      id: 'stat_speed_boost',
      title: 'Tachyon Thrusters',
      category: 'stat',
      rarity: 'common',
      description: '+12% Movement Speed & -15% Dash Cooldown',
      iconName: 'Wind',
      apply: (p: Player) => {
        p.stats.moveSpeed += 30;
        p.dashCooldownMax = Math.max(1.0, p.dashCooldownMax * 0.85);
      },
    },
    {
      id: 'stat_crit_strike',
      title: 'Targeting Sub-Routine',
      category: 'stat',
      rarity: 'epic',
      description: '+8% Critical Strike Chance & +0.4x Crit Damage',
      iconName: 'Crosshair',
      apply: (p: Player) => {
        p.stats.critChance += 0.08;
        p.stats.critMultiplier += 0.4;
      },
    },
    {
      id: 'stat_magnet_flux',
      title: 'Quantum Vacuum Siphon',
      category: 'stat',
      rarity: 'common',
      description: '+45% Item & XP magnet attraction radius',
      iconName: 'Magnet',
      apply: (p: Player) => {
        p.stats.magnetRange += 65;
      },
    },
    {
      id: 'stat_multishot',
      title: 'Splitter Capacitor',
      category: 'stat',
      rarity: 'legendary',
      description: '+1 Additional Projectile fired by ALL weapons',
      iconName: 'Layers',
      apply: (p: Player) => {
        p.stats.projectileCountBonus += 1;
      },
    },
    {
      id: 'stat_pierce_bonus',
      title: 'Depleted Uranium Core',
      category: 'stat',
      rarity: 'rare',
      description: '+1 Pierce to all projectiles & +10% Projectile Speed',
      iconName: 'ChevronsRight',
      apply: (p: Player) => {
        p.stats.projectilePierceBonus += 1;
        p.stats.projectileSpeedMultiplier += 0.10;
      },
    },
    {
      id: 'stat_regen_nanites',
      title: 'Nanite Repair Swarm',
      category: 'stat',
      rarity: 'rare',
      description: '+1.5 Health Regeneration per second',
      iconName: 'Activity',
      apply: (p: Player) => {
        p.stats.healthRegen += 1.5;
      },
    },
  ];

  options.push(...statUpgrades);

  // Shuffle and pick 3 distinct cards
  const shuffled = [...options].sort(() => Math.random() - 0.5);
  const selected: UpgradeOption[] = [];
  const seenIds = new Set<string>();

  for (const item of shuffled) {
    if (!seenIds.has(item.id)) {
      seenIds.add(item.id);
      selected.push(item);
      if (selected.length === 3) break;
    }
  }

  return selected;
}
