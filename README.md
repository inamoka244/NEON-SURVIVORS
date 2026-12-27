<div align="center">

# ⚡ NEON SURVIVORS

**Cyberpunk top-down survival shooter · Playable in your browser · No install required**

[![Deploy to GitHub Pages](https://github.com/inamoka244/NEON-SURVIVORS/actions/workflows/deploy.yml/badge.svg)](https://github.com/inamoka244/NEON-SURVIVORS/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-06b6d4.svg)](LICENSE)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-a463ff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)

### ▶▶ [PLAY NOW](https://inamoka244.github.io/NEON-SURVIVORS/) ◀◀

*A futuristic top-down cyberpunk survival shooter — battle endless robotic swarms,
annihilate colossal cybernetic titans, and extract with illegal combat technologies.*
*Built as a single self-contained HTML file. No install, no plugins, just play.*

</div>

---

## 📖 Contents

[About](#-about) · [Play Online](#-play-online) · [Features](#-features) · [Controls](#%EF%B8%8F-controls) · [Game Systems](#-game-systems) · [Tech Stack](#%EF%B8%8F-tech-stack) · [Project Structure](#-project-structure) · [Local Development](#-local-development) · [Deployment](#-deployment) · [Game Tutorial](#-game-tutorial) · [License](#-license)

## 🎮 About

**NEON SURVIVORS** is a cyberpunk-themed, top-down survival shooter inspired by Vampire Survivors.
You play a cybernetically enhanced combat agent dropped into a neon metropolis, a bio-engineering
laboratory, or an alien wasteland, facing an endless tide of machines: your weapons fire
automatically, you dodge, weave and outposition the swarm, collect XP crystals, pick one of three
upgrades each level-up, and survive the bullet-hell storms of giant bosses down to the final second.

For the complete gameplay manual, read **[docs/TUTORIAL.md](docs/TUTORIAL.md)**.

## 🌐 Play Online

| Item | URL |
| --- | --- |
| **Game URL** | https://inamoka244.github.io/NEON-SURVIVORS/ |
| Source code | https://github.com/inamoka244/NEON-SURVIVORS |
| Deployment | GitHub Actions auto-build → GitHub Pages |

> Runs directly in any modern browser (Chrome / Edge / Firefox / Safari). Desktop and mobile are both fully supported.

## ✨ Features

- **3 game modes** — SURVIVAL (standard 20-minute run), ENDLESS (infinite scaling), BOSS RUSH (elite challenge)
- **5 unlockable agents** — VIPER / TITAN / CIPHER / NOVA / SPECTRE, each with a signature starting weapon, passive stats and ultimate skill
- **3 themed maps** — different difficulty multipliers, obstacle layouts and hazard zones (electric fences / radiation fields)
- **7 weapons + Mk upgrades** — every weapon levels up to Mk.5 with growing damage and projectile counts
- **Pick-1-of-3 upgrade draft** — common / rare / epic / legendary rarity tiers
- **5 enemy AI archetypes** — Chasers, Stalkers, Snipers, Brutes and Kamikazes join the spawn pool over time
- **Milestone boss fights** — colossal bosses descend at minutes 3 / 7 / 12 / 18 with fan-spread and ring bullet-hell patterns
- **Meta-progression** — Cyber Coins → 8 permanent Cyber Armory upgrades → unlock agents and maps
- **10 achievements** — complete combat milestones to earn bonus coins
- **Local leaderboard** — top 20 runs plus career statistics
- **100% procedural audio** — cyber-synthwave BGM (124/142 BPM) and every weapon sound synthesized live with the Web Audio API; zero audio assets
- **Mobile support** — virtual joystick plus DASH / ULTIMATE buttons, auto-enabled on touch devices

## 🕹️ Controls

| Action | Keyboard / Mouse | Touch |
| --- | --- | --- |
| Move | `W` `A` `S` `D` or arrow keys | Virtual joystick (bottom-left) |
| Aim | Mouse position (optional auto-aim in Settings) | Auto-locks nearest enemy |
| Fire | Auto-fire on by default (hold left mouse button if disabled in Settings) | Auto-fire |
| Dash | `Space` / `Shift` (brief invulnerability frames) | DASH button |
| Ultimate | `E` / `Q` (glows when fully charged) | ULTIMATE button |
| Pause | `Esc` | HUD pause button |

## 🧩 Game Systems

### Game Modes

| Mode | Goal |
| --- | --- |
| **SURVIVAL** | Standard protocol: survive **20 minutes (1,200 seconds)** to win and bank an extra **+500 Cyber Coins** |
| **ENDLESS** | Infinite scaling: enemy power grows forever — chase the high score |
| **BOSS RUSH** | Elite challenge: an endless boss-fight focused gauntlet |

### Playable Agents

| Agent | Title | Starting Weapon | Passive | Ultimate | Unlock |
| --- | --- | --- | --- | --- | --- |
| **VIPER** | Cyber Assassin | Pulse Blaster | Speed / crit focus | NEON CHRONO BLINK | Unlocked from start |
| **TITAN** | Exo-Juggernaut | Scatter Shocker | HP / shield / armor focus | TITAN FORTRESS | Unlocked from start |
| **CIPHER** | Netrunner Hacker | Tesla Arc Gun | Magnet / cooldown focus | OVERLOAD EMP | Eliminate 150 enemies (career total) |
| **NOVA** | Quantum Operative | Dual Plasma SMGs | Damage / fire-rate focus | SUPERNOVA BARRAGE | Defeat any Boss |
| **SPECTRE** | Void Phantom | Singularity Vortex | +1 projectile to every weapon / crit damage | SINGULARITY COLLAPSE | Score 50,000+ in a single run |

### Battle Maps

| Map | Difficulty | Environment | Unlock |
| --- | --- | --- | --- |
| **NEON CITY** (Sector 7 — Lower Slums) | ×1.0 | Two electric-fence hazard zones | Unlocked from start |
| **CYBERNETIC LABORATORY** (Apex Bio-Tech Facility) | ×1.25 | Four generator obstacles + radiation fields | Unlocked from start |
| **ALIEN WASTELAND** (Forbidden Zone Zero) | ×1.5 | Three hazard zones, tougher enemies | Survive 5 minutes in a single run |

### Arsenal

| Weapon | Class | Damage | Fire Rate (shots/s) | Projectiles | Trait |
| --- | --- | --- | --- | --- | --- |
| Pulse Blaster | Kinetic | 24 | 4.5 | 1 | Reliable all-round energy pistol |
| Dual Plasma SMGs | Rapid Fire | 14 | 11.0 | 2 | Twin high-speed bullet hose |
| Scatter Shocker | Heavy Burst | 22 | 1.8 | 6 | Wide short-range shotgun fan |
| Hyper Railgun | Sniper | 85 | 1.2 | 1 | Infinite pierce, ignores obstacles |
| Tesla Arc Gun | Chain Energy | 32 | 2.2 | 1 | Chain lightning arcs to 3 targets |
| Micro-Swarm Missiles | Explosive | 45 | 1.5 | 2 | Homing swarm + splash explosion |
| Singularity Vortex | Gravity | 18 | 1.0 | 1 | Slowing singularity, constant grind damage |

> Mk upgrade scaling: damage ×(1 + 0.25 × (Mk − 1)); Mk.3 adds +1 projectile; Mk.5 adds another +1 projectile and ×1.35 damage.

### Enemies & Bosses

Enemies evolve over time: **Stalkers** join at minute 1, **Snipers** at minute 2, **Brutes** at minute 3 and **Kamikazes** at minute 4. Enemy HP and damage scale linearly with survival time, multiplied by the map difficulty.

**Bosses descend at minutes 3 / 7 / 12 / 18** (full-screen red alert + dedicated boss BGM). Every boss alternates between two bullet-hell patterns — a five-shot fan spread and a sixteen-direction ring — and drops a pile of coins, a medkit and a magnet when destroyed.

### Progression & Meta

- **In-run upgrades**: collect XP crystals to level up and draft one of three cards — weapon Mk tiers, new weapon installs, or 10 stat boosts
- **Cyber Armory**: spend Cyber Coins on 8 permanent upgrades (HP / damage / speed / crit / magnet / armor / coin gain / revives) that persist across runs
- **Achievements**: 10 milestones, each paying out coins
- **Score formula**: `kills × 100 + seconds survived × 15 + damage ÷ 20 + bosses × 2500` (winners get an extra +10,000)
- **Saving**: progress auto-saves to your browser's `localStorage` — no login required

## 🏗️ Tech Stack

| Layer | Technology | Details |
| --- | --- | --- |
| Rendering | Canvas 2D + `requestAnimationFrame` | Grid, obstacles, enemies, bullets, particles and damage numbers are all drawn by the `GameEngine`; delta-time capped at 0.1 s |
| UI | React 19 + Tailwind CSS 4 | Menu / HUD / modals are React components polling an engine snapshot at 30 Hz |
| Audio | Web Audio API | Oscillators + noise buffers synthesize BGM and SFX live, with Master / Music / SFX volume channels |
| Data | `localStorage` | 8 `neon_survivors_*` keys: coins, meta upgrades, unlocks, achievements, leaderboard, settings, career stats |
| Build | Vite 7 + `vite-plugin-singlefile` | Output is a **single `dist/index.html`** (~389 KB / 104 KB gzipped) that runs on any static host |

## 📁 Project Structure

```text
NEON-SURVIVORS/
├── .github/workflows/deploy.yml   # GitHub Pages auto-deploy workflow
├── index.html                     # Entry HTML (inlined cyberpunk UI styles)
├── package.json
├── tsconfig.json
├── vite.config.ts                 # singlefile bundling + @ alias
├── LICENSE
└── src/
    ├── main.tsx                   # React mount point
    ├── App.tsx                    # Screen state machine + modal routing + engine lifecycle
    ├── index.css
    ├── game/                      # —— Pure game logic (no React dependency)
    │   ├── engine.ts              # GameEngine: main loop / AI / bosses / rendering
    │   ├── constants.ts           # Weapon / character / map data tables
    │   ├── upgrades.ts            # Upgrade card pool generator
    │   └── input.ts               # Keyboard / mouse / touch input manager
    ├── components/                # —— 13 UI components
    │   ├── MainMenu.tsx  HUD.tsx  PauseMenu.tsx  GameOverModal.tsx
    │   ├── CharacterSelectModal.tsx  MapSelectModal.tsx
    │   ├── LevelUpModal.tsx  ArmoryModal.tsx  SettingsModal.tsx
    │   ├── AchievementsModal.tsx  LeaderboardModal.tsx
    │   ├── BossWarning.tsx  TouchControls.tsx
    ├── services/
    │   ├── audio.ts               # Procedural audio synthesizer
    │   └── storage.ts             # localStorage save manager
    ├── types/game.ts              # Global type definitions
    └── utils/cn.ts                # className merge utility
```

## 💻 Local Development

**Requirements**: Node.js ≥ 20.19 (22+ recommended) and npm.

```bash
git clone https://github.com/inamoka244/NEON-SURVIVORS.git
cd NEON-SURVIVORS
npm install        # install dependencies (exact versions pinned in package.json)
npm run dev        # dev server, default http://localhost:5173
npm run build      # produce the single-file dist/index.html
npm run preview    # preview the production build locally
```

## 🚀 Deployment

The repository ships with a GitHub Actions workflow at `.github/workflows/deploy.yml`:

1. Every push to `main` triggers: install dependencies → `vite build` → upload build artifact → deploy to GitHub Pages
2. When the workflow completes, the game is live at https://inamoka244.github.io/NEON-SURVIVORS/
3. It can also be triggered manually from the Actions tab (`workflow_dispatch`)

> The first deployment requires GitHub Pages to be enabled for the repository: **Settings → Pages → Build and deployment → Source: "GitHub Actions"**. The workflow also enables Pages automatically (`enablement: true`).

## 📚 Game Tutorial

From your first run to the 20-minute victory, from unlocking agents to modding the game — the complete manual lives in **[docs/TUTORIAL.md](docs/TUTORIAL.md)**, including:

- A 5-minute quick-start guide and full control reference
- Deep dives into all 3 modes / 5 agents / 3 maps / 7 weapons
- Bestiary, spawn rules and scaling-curve formulas
- Boss milestone bullet-hell mechanics and drop tables
- Cyber Armory cost formulas and recommended buy order
- Score formula, achievement list and save-file structure
- Developer guide: how to add weapons / agents / maps and where to tune difficulty

## 📄 License

Released under the [MIT License](LICENSE). © 2026 Ahmed Diwani (inamoka244)
