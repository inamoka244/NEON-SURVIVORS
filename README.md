# NEON SURVIVORS — Complete Game Manual

> Play online: **https://inamoka244.github.io/NEON-SURVIVORS/**
>
> This is the full gameplay handbook and developer guide. For a quick overview, see the [README](../README.md).

---

## Table of Contents

1. [Getting Started: Your First Run](#1-getting-started-your-first-run)
2. [Full Control Reference](#2-full-control-reference)
3. [The Three Game Modes](#3-the-three-game-modes)
4. [Agent Guide (Playable Characters)](#4-agent-guide-playable-characters)
5. [Map Guide](#5-map-guide)
6. [Weapon Deep Dive](#6-weapon-deep-dive)
7. [Upgrade Pool & Rarities](#7-upgrade-pool--rarities)
8. [Bestiary](#8-bestiary)
9. [Boss Milestone Guide](#9-boss-milestone-guide)
10. [Pickups Reference](#10-pickups-reference)
11. [Meta-Progression: Coins & the Cyber Armory](#11-meta-progression-coins--the-cyber-armory)
12. [Achievements](#12-achievements)
13. [Scoring & the Leaderboard](#13-scoring--the-leaderboard)
14. [Save Files](#14-save-files)
15. [Playing on Mobile](#15-playing-on-mobile)
16. [The 20-Minute Survival Timeline (Advanced Strategy)](#16-the-20-minute-survival-timeline-advanced-strategy)
17. [Developer Guide](#17-developer-guide)

---

## 1. Getting Started: Your First Run

1. Launch the game to reach the main menu. **SURVIVAL** (standard survival) is selected by default.
2. The default agent is **VIPER** (Cyber Assassin) and the default map is **NEON CITY** — just hit START to drop in.
3. In your first seconds you only need to worry about three things:
   - **Positioning**: move with WASD / arrow keys — your weapon **fires automatically** (on by default, no button needed);
   - **Leveling**: slain enemies drop cyan XP crystals; walk near them to collect. Fill the XP bar to open a **pick-1-of-3** upgrade draft;
   - **Health**: the red bar (bottom-left) is HP and the blue bar is SHIELD. A depleted shield only starts recharging after 3 seconds, and base HP regen is slow (0.5/s) — so **dodging bullets matters more than tanking them**.
4. In SURVIVAL the goal is to **survive 20 minutes (1,200 seconds)**. Dying never claws back coins you already picked up — coins bank to your save the instant you touch them.
5. Death or victory opens the results screen: final score, coins earned and your final build at a glance. Hit **REDEPLOY AGENT** to jump straight back in.

**New-player advice**: for your first few runs, don't chase damage. Prioritize survival cards like **Cyber-Biotic Core** (+30 max HP and heals 40) and **Tachyon Thrusters** (+move speed), and learn to "kite a conga line" — circle around so enemies cluster into a trail behind you, then turn and mow them down.

## 2. Full Control Reference

| Action | Keyboard / Mouse | Touch |
| --- | --- | --- |
| Move | `W` `A` `S` `D` or arrow keys (diagonals auto-normalized) | Virtual joystick, bottom-left |
| Aim | Mouse position (enable AUTO-AIM TARGETING in Settings to lock the nearest enemy within 750 px) | Auto-aims at the nearest enemy |
| Fire | **Auto-fire is on by default**; disabling it in Settings requires holding the left mouse button | Auto-fire |
| Dash | `Space` / left `Shift` / right `Shift` | DASH button |
| Ultimate | `E` or `Q` (button lights up when fully charged) | ULTIMATE button |
| Pause | `Esc` or the top-right HUD button | HUD pause button |

**Dash mechanics**: a dash lasts 0.22 seconds at 2.8× move speed with a 2.2-second cooldown. You are **completely invulnerable** during the dash and for 0.1 s after it ends, leaving an afterimage trail. Dash direction follows your current movement (toward the crosshair if standing still).

**Ultimate mechanics**: every enemy hit charges **1.2 energy**; at 100 you can unleash, and the effect lasts 4 seconds (per-agent effects below).

**Other rules**: contact damage ticks every frame you touch an enemy; armor reduces incoming damage by a percentage; coins bank the moment they're picked up, so playing safe never loses you currency.

## 3. The Three Game Modes

| Mode | Goal | Notes |
| --- | --- | --- |
| **SURVIVAL** | Survive 20 minutes | The only mode with a victory screen. Reach 1,200 seconds to win and bank an extra **+500 Cyber Coins** |
| **ENDLESS** | Chase the high score | No victory condition; enemy power scales forever |
| **BOSS RUSH** | Chase the high score | No victory condition; in the current version its spawning logic matches ENDLESS, positioned as the "boss-fight experience" mode |

> Boss milestones (minutes 3 / 7 / 12 / 18) trigger in **all three modes**; only SURVIVAL settles a victory at the 20-minute mark.

## 4. Agent Guide (Playable Characters)

| Agent | Title | Starting Weapon | Passive (actual values) | Ultimate | Unlock |
| --- | --- | --- | --- | --- | --- |
| **VIPER** | Cyber Assassin | Pulse Blaster | Move speed 340, crit chance 20%, crit multiplier 2.2 | **NEON CHRONO BLINK** | Unlocked from start |
| **TITAN** | Exo-Juggernaut | Scatter Shocker | HP 160, shield 80, armor 15%, move speed 275 | **TITAN FORTRESS** | Unlocked from start |
| **CIPHER** | Netrunner Hacker | Tesla Arc Gun | Magnet radius 210, cooldown reduction 20%, HP 90 | **OVERLOAD EMP** | Eliminate **150** enemies (career total) |
| **NOVA** | Quantum Operative | Dual Plasma SMGs | Damage ×1.25, fire rate ×1.20, pierce +1 | **SUPERNOVA BARRAGE** | Defeat any **Boss** |
| **SPECTRE** | Void Phantom | Singularity Vortex | +1 projectile on every weapon, crit multiplier 2.6, crit chance 15%, HP 110 | **SINGULARITY COLLAPSE** | Score **50,000+** in a single run |

### Ultimate Skills in Detail

- **NEON CHRONO BLINK (VIPER)**: instantly sprays **36 plasma bolts** in all 360° directions (65 damage each, piercing 3 targets) — wipes out any surround in a blink.
- **TITAN FORTRESS (TITAN)**: deals **140 × damage multiplier** to every enemy within 400 px, blasts them back hard, and **clears all enemy bullets on screen** — the panic button when a boss ring has you cornered.
- **OVERLOAD EMP (CIPHER)**: deals **120 × damage multiplier** to every enemy on screen, **stuns them for 2.5 seconds**, and clears all enemy bullets.
- **SUPERNOVA BARRAGE (NOVA)**: calls **8 orbital bombardments** around the agent (one every 150 ms within ±600 px, each a 120 px-radius blast for 180 × damage multiplier).
- **SINGULARITY COLLAPSE (SPECTRE)**: launches **3 giant singularity orbs** (120 damage, infinite pierce) that crawl forward devouring entire swarms.

> Unlock progress is tracked in your **career statistics** (career kills / career boss kills / best single-run score) and accumulates across runs — it is never lost.

## 5. Map Guide

| Map | Difficulty | Hazards | Obstacles | Unlock |
| --- | --- | --- | --- | --- |
| **NEON CITY** (Sector 7 — Lower Slums) | ×1.0 | Electric fences on both sides (radius 45, continuous damage) | 2 barriers + 2 pillars + 2 crates | Unlocked from start |
| **CYBERNETIC LABORATORY** (Apex Bio-Tech Facility) | ×1.25 | Two radiation fields (radius 60, top and bottom) | 4 generators, one per corner | Unlocked from start |
| **ALIEN WASTELAND** (Forbidden Zone Zero) | ×1.5 | 2 radiation fields (radius 70) + 1 central electric fence (radius 50), higher damage | 2 pillars + 2 barriers | **Survive 5 minutes in a single run** |

**Key points**:

- The difficulty multiplier scales both enemy **HP (×35%/minute × multiplier)** and **damage (×25%/minute × multiplier)** — ALIEN WASTELAND enemies are noticeably tankier and hit harder, but drops and XP come from the same pool, making it the score-chasing map.
- Hazard zones (electric fences / radiation) drain HP every frame you stand in them — never plant your feet inside one while DPS-ing.
- Obstacles block **the player, enemies, and every projectile except the Railgun** — great for funneling enemies, but they also block your own shots; the Railgun is the only weapon that ignores obstacles.

## 6. Weapon Deep Dive

| Weapon | Class | Damage | Fire Rate (shots/s) | Projectiles | Bullet Speed | Pierce | Trait |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Pulse Blaster** | Kinetic | 24 | 4.5 | 1 | 720 | 1 | Balanced, dependable energy pistol |
| **Dual Plasma SMGs** | Rapid Fire | 14 | 11.0 | 2 | 800 | 1 | Twin fast guns, point-blank DPS hose |
| **Scatter Shocker** | Heavy Burst | 22 | 1.8 | 6 | 640 | 2 | Wide 0.42-rad shotgun fan, crowd-mower |
| **Hyper Railgun** | Sniper | 85 | 1.2 | 1 | 1600 | **999** | Rail-slings through everything, **ignores obstacles** |
| **Tesla Arc Gun** | Chain Energy | 32 | 2.2 | 1 | 900 | 1 | On hit, arcs chain to **3 targets** (0.75× damage, ×0.8 per jump, up to 220 px away) |
| **Micro-Swarm Missiles** | Explosive | 45 | 1.5 | 2 | 520 | 1 | **Homing** (turn rate 0.15), explodes on impact (radius 65, 0.8× splash damage) |
| **Singularity Vortex** | Gravity | 18 | 1.0 | 1 | 220 | **999** | Slow-moving singularity (3.5 s lifetime, radius 24) that grinds whatever it touches |

### Mk Level Scaling Formulas

- Per-level damage: `base damage × (1 + 0.25 × (Mk − 1))`;
- **Mk.3**: projectiles **+1**;
- **Mk.5**: another **+1** projectile and damage ×1.35;
- Every weapon caps at **Mk.5**, and you can equip at most **4 weapons** at once.

Worked example — Scatter Shocker at Mk.5: 22 × 2 × 1.35 ≈ 59.4 damage per pellet, 8 pellets, wide fan. That's the birth of a screen-clearer.

## 7. Upgrade Pool & Rarities

Every level-up rolls **3 distinct cards** from the pool (pick one in the modal):

- **Weapon Mk upgrades**: cards that raise an equipped weapon's Mk tier (Mk.2 = rare/blue, Mk.3–4 = epic/purple, Mk.5 = legendary/gold);
- **Weapon installs**: while you have fewer than 4 weapons equipped, unequipped weapons appear as epic cards titled `INSTALL: <weapon>`;
- **Stat boosts** (10 kinds):

| Stat Card | Rarity | Effect |
| --- | --- | --- |
| Plasma Overcharge | rare | All weapons +15% damage |
| Neural Overclocking | rare | Fire rate +14% |
| Cyber-Biotic Core | common | Max HP +30 and instantly heal 40 HP |
| Deflector Matrix | rare | Max shield +25 and instantly restore 25 shield |
| Tachyon Thrusters | common | Move speed +30, dash cooldown ×0.85 |
| Targeting Sub-Routine | epic | Crit chance +8%, crit multiplier +0.4 |
| Quantum Vacuum Siphon | common | Pickup magnet radius +65 |
| Splitter Capacitor | **legendary** | **+1 projectile on every weapon** |
| Depleted Uranium Core | rare | All weapons pierce +1, bullet speed +10% |
| Nanite Repair Swarm | rare | HP regen +1.5/s |

**Draft priorities**: early game pick HP / move speed to stay alive → mid game grab Splitter Capacitor and Depleted Uranium Core to scale volume → late game amplify with Plasma Overcharge and Targeting Sub-Routine for crit damage.

## 8. Bestiary

| Enemy | HP | Speed | Contact Damage | XP | Coins | Behavior |
| --- | --- | --- | --- | --- | --- | --- |
| **CHASER** | 45 | 160 | 12 | 10 | 3 | Beelines toward you |
| **STALKER** | 65 | 210 | 18 | 18 | 5 | Winds up a **lunge (×2.8 speed)** when within 180 px, once every 3 s |
| **SNIPER** | 50 | 140 | 15 | 22 | 6 | Kites to keep a 260–420 px gap; fires a 18-damage shot every 2.2 s within 500 px |
| **BRUTE** | 220 | 110 | 28 | 45 | 12 | Every 4.5 s slams the ground within 220 px (radius-140 shockwave, 22 damage + screen shake) |
| **KAMIKAZE** | 35 | 230 | 30 | 15 | 4 | Charges in and **self-destructs** within 40 px (radius-90 blast, 35 damage + 32 direct) |

### Spawn Rules & Scaling Curves

- Spawn interval shrinks over time: `max(0.35, 1.2 − alive minutes/600 × 0.75)`... in practice it bottoms out at **0.35 s by the 10-minute mark**;
- On-screen enemy cap: **90**;
- Enemy HP scaling: `45 × (1 + minutes × 0.35) × map multiplier`; damage scaling: `12 × (1 + minutes × 0.25) × map multiplier`;
- Type unlock timeline: **Stalkers** join the spawn pool at minute 1, **Snipers** at minute 2, **Brutes** at minute 3 and **Kamikazes** at minute 4.

## 9. Boss Milestone Guide

- Bosses descend at **minutes 3 / 7 / 12 / 18**, preceded by a full-screen red "EMERGENCY THREAT PROTOCOL" alert and music switching to the 142 BPM boss theme;
- **Minute 3: CYBER-MECH TITAN** (HP 3,500 × map multiplier);
- **Minutes 7 / 12 / 18: BIO-SYNTH OVERLORD** (HP 6,500 × map multiplier);
- Boss stats: contact damage 35, radius 42; drops **3 × 25 coins + a large medkit + a magnet** and awards 200 XP;
- **Dual bullet-hell patterns**: a **five-shot fan spread** every 1.8 s (14 damage per bolt) and a **sixteen-direction ring** every 5.5 s (16 damage per bolt).

**How to fight them**:

1. The boss charges up with a screen shake before each ring — use dash i-frames to slip through the gaps between bolts;
2. Don't tunnel-vision on the boss: minions keep spawning during the fight (up to 90 on screen) — carve out an escape lane first;
3. TITAN's and CIPHER's ultimates clear all enemy bullets — save them for a ring wave for maximum value;
4. Defeating any boss unlocks the NOVA agent and advances the related achievements.

## 10. Pickups Reference

| Pickup | Color | Drop Chance | Effect |
| --- | --- | --- | --- |
| XP crystal | cyan diamond | 100% | Adds XP; full bar triggers a level-up |
| Cyber Coin | amber coin | 22% | +coins (3–12 depending on enemy type), banked to your save on pickup |
| Medkit | green | 4% | Restores 35 HP |
| Shield Cell | blue | 2% | Restores 40 shield |
| Magnet | purple | 1.2% | **Vacuums every pickup on screen** to you |
| EMP Nuke | pink | 0.8% | **Wipes every non-boss enemy** (bosses take 200 damage) |

Pickups inside your magnet radius (base 110) are actively pulled toward you — the bigger your magnet radius, the more efficient your "sweeping".

## 11. Meta-Progression: Coins & the Cyber Armory

Cyber Coins are your cross-run currency. Spend them in the main menu's **ARMORY / SHOP** on 8 permanent upgrades:

| Permanent Upgrade | Effect (per level) | Max Level | Base Price | Price Multiplier |
| --- | --- | --- | --- | --- |
| Nano Plating | Max HP +15 | 5 | 150 | ×1.8 |
| Overcharged Capacitor | All weapons +10% damage | 5 | 200 | ×1.9 |
| Cybernetic Thrusters | Move speed +25 | 5 | 120 | ×1.7 |
| Synaptic Targeting | Crit chance +4% | 5 | 180 | ×1.8 |
| Flux Magnetizer | Magnet radius +35 | 5 | 100 | ×1.6 |
| Dermal Subdermal Weave | Armor +5% | 5 | 220 | ×2.0 |
| Crypto Siphon | Coin gain +15% | 5 | 160 | ×1.8 |
| Quantum Reconstructor | **+1 revive per run** | 2 | 800 | ×2.5 |

- Price formula: `round(base price × multiplier^current level)` — each purchase raises the next; maxing one track costs tens of thousands of coins;
- New saves start with a gift of **100 coins**;
- **Recommended buy order**: Quantum Reconstructor first (revive safety net) → Flux Magnetizer + Cybernetic Thrusters (survivability & pickup efficiency) → Overcharged Capacitor / Synaptic Targeting (damage) → Nano Plating to round out.

## 12. Achievements

| Achievement | Condition | Reward |
| --- | --- | --- |
| First Blood | Your first kill | 50 |
| Swarm Slayer | 500 career kills | 200 |
| Titan Dismantler | Defeat the CYBER-MECH TITAN | 400 |
| Bio-Synth Purifier | Defeat the BIO-SYNTH OVERLORD | 600 |
| Neon Veteran | Survive 5 minutes in one run | 250 |
| Apex Survivor | Survive 10 minutes in one run | 500 |
| Crypto Baron | Collect 1,000 career coins | 300 |
| Full Arsenal | Have 4 weapons equipped at once | 250 |
| Critical Overdrive | 100 career critical hits | 200 |
| Infinite Protocol | Reach wave 15 in ENDLESS | 500 |

> Note: the counters for Full Arsenal and Infinite Protocol are wired in a later patch (see the developer guide); the other 8 are fully tracked in the current version.

## 13. Scoring & the Leaderboard

**Score formula**: `kills × 100 + seconds survived × 15 + total damage ÷ 20 + boss kills × 2500`; the victory screen adds a flat **+10,000**.

- The LEADERBOARD keeps your local **top 20 runs**: mode, map, agent, kills, duration and date;
- It also shows career stats: total kills, total playtime, boss kills, total runs.

## 14. Save Files

All progress lives in your browser's `localStorage` (no login, nothing leaves your machine):

| Save Key | Contents |
| --- | --- |
| `neon_survivors_coins` | Coin balance |
| `neon_survivors_meta_upgrades` | Cyber Armory permanent upgrade levels |
| `neon_survivors_characters` | Unlocked agents |
| `neon_survivors_maps` | Unlocked maps |
| `neon_survivors_achievements` | Achievement progress |
| `neon_survivors_highscores` | Leaderboard (top 20) |
| `neon_survivors_settings` | Volume and gameplay settings |
| `neon_survivors_stats` | Career statistics |

Saves are bound to this browser + domain: switching browsers or clearing site data resets progress. To do a full reset on purpose, run `localStorage.clear()` in the console and refresh.

## 15. Playing on Mobile

- Touch devices **automatically show** the virtual controls (toggle ON-SCREEN TOUCH CONTROLS in Settings);
- Joystick (bottom-left) to move — the further you push, the faster you go; **DASH** and **ULTIMATE** buttons bottom-right;
- Aiming on touch relies on **auto-aim** — keep AUTO-AIM TARGETING enabled in Settings;
- Landscape orientation is recommended; if the frame rate dips, disable SCREEN SHAKE and damage numbers in Settings.

## 16. The 20-Minute Survival Timeline (Advanced Strategy)

| Time | Situation | Strategy |
| --- | --- | --- |
| **0–3 min** | Only Chasers; spawn interval 1.2 → 1.0 s | Circle-kite into a conga line, fight up close, bank your first Mk.3; don't waste XP pickups at map edges |
| **3 min** | **Boss 1: CYBER-MECH TITAN** | Save dash for the rings; orbit the boss in arcs so the fan spreads fire into open space |
| **3–7 min** | Stalkers / Snipers enter the pool | Kill Snipers first (kiting is their whole personality); use obstacles to funnel and counter-attack |
| **7 min** | **Boss 2: BIO-SYNTH OVERLORD** (HP nearly doubles) | Make sure you're at 4 weapons with Splitter Capacitor secured; punch through bullet waves with dash i-frames |
| **7–12 min** | Brutes + Kamikazes mixed in; spawning nears 0.5 s | Move speed and magnet radius are lifelines; side-step Kamikazes the moment you hear/see their approach cue |
| **12 min** | **Boss 3** | Check whether your Quantum Reconstructor revives are still stocked |
| **12–18 min** | Damage scaling starts getting away from you | Only sweep the edges; keep the center clear for XP; hold your ultimate at 100 energy |
| **18 min** | **Boss 4** | The last wall: drop the ultimate exactly on a ring wave, thread the gaps with i-frames |
| **18–20 min** | The darkest hour before dawn | Stay calm, keep the big circle rolling, and survive to 1,200 s for **APEX SURVIVOR** |

## 17. Developer Guide

### File Map

| File | Responsibility |
| --- | --- |
| `src/game/engine.ts` | `GameEngine`: RAF main loop (delta capped at 0.1 s), player/weapon/projectile/enemy/pickup/particle updates, boss AI, spawning & difficulty scaling, Canvas rendering |
| `src/game/constants.ts` | The `WEAPONS` / `CHARACTERS` / `MAPS` data tables |
| `src/game/upgrades.ts` | `generateUpgradeOptions(player)`: weapon Mk cards / installs / 10 stat cards → shuffle and draw 3 |
| `src/game/input.ts` | `InputManager`: keyboard & mouse listeners, WASD + arrows, touch joystick fields, Esc pause callback |
| `src/services/storage.ts` | `storageManager`: coins / meta upgrades / unlocks / achievements / top-20 leaderboard / settings / career stats + `recordRun()` run settlement and unlock checks |
| `src/services/audio.ts` | `soundManager`: 100% procedural WebAudio — a 124/142 BPM synthwave sequencer plus every weapon SFX |
| `src/App.tsx` | Screen state machine (menu/playing/game_over) + modal routing + 30 Hz HUD polling |
| `src/components/*.tsx` | 13 UI components (menu, HUD, modals, boss alert, touch controls) |
| `src/types/game.ts` | All shared type definitions |

### How to Extend

- **Add a weapon**: append a `WeaponDef` entry to `WEAPONS` in `constants.ts` (including its 5 `levelDescriptions`), add its id to the `allWeaponIds` list in `upgrades.ts`, and add a synth voice to the `playShoot` switch in `audio.ts`.
- **Add an agent**: add a `CharacterDef` to `CHARACTERS` (`statModifiers` merge straight into player stats); the unlock logic lives at the `unlockCharacter` call sites inside `storage.recordRun()`.
- **Add a map**: add a `MapData` entry to `MAPS` (with `obstacles` / `hazards` coordinates); unlocks likewise live in `recordRun()` (e.g. `timeSurvived >= 300 → unlockMap('alien_wasteland')`).
- **Tune difficulty**: spawn interval and the enemy cap live in `updateSpawning()` in `engine.ts`; the HP/damage scaling curves live in `spawnEnemyWave()` (`hpScale` / `dmgScale`); boss HP and milestones live in `spawnBoss()`.
- **UI theme**: neon palette, scanlines and glow styles are concentrated in the inline `<style>` of `index.html` and Tailwind classes.

### Reserved Extension Points (not wired in the current version)

- A `shield_bearer` enemy type and a `boss_dreadnought` type are defined but not yet implemented (the minute-12/18 milestones currently spawn the same BIO-SYNTH OVERLORD as minute 7);
- The `waveNumber` field is declared but never incremented — the ENDLESS wave counter and the Infinite Protocol achievement hook are pending;
- The Full Arsenal (4-weapon) achievement's automatic counter is pending;
- The `quality` settings field exists but has no UI toggle yet.

---

Good luck out there, agent. **SEE YOU IN THE GRID.**
