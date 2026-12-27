<div align="center">

# ⚡ NEON SURVIVORS

**赛博朋克俯视角生存射击游戏 · 浏览器在线即玩 · 无需安装**

[![Deploy to GitHub Pages](https://github.com/inamoka244/NEON-SURVIVORS/actions/workflows/deploy.yml/badge.svg)](https://github.com/inamoka244/NEON-SURVIVORS/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-06b6d4.svg)](LICENSE)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-a463ff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)

### ▶▶ [立即游玩 / PLAY NOW](https://inamoka244.github.io/NEON-SURVIVORS/) ◀◀

*A futuristic top-down cyberpunk survival shooter — battle endless robotic swarms,
annihilate colossal cybernetic titans, and extract with illegal combat technologies.*
*Built as a single self-contained HTML file. No install, no plugins, just play.*

</div>

---

## 📖 目录

[游戏简介](#游戏简介) · [在线游玩](#在线游玩) · [游戏特性](#游戏特性) · [操作说明](#操作说明) · [游戏系统](#游戏系统) · [技术架构](#技术架构) · [项目结构](#项目结构) · [本地开发](#本地开发) · [部署说明](#部署说明) · [游戏教程](#游戏教程) · [许可证](#许可证)

## 🎮 游戏简介

**NEON SURVIVORS** 是一款受 Vampire Survivors 启发的赛博朋克题材俯视角生存射击游戏。
你将扮演经过义体改造的作战特工，空降到霓虹都市、生化实验室或外星废土，
面对无穷无尽的机械狂潮：自动开火、走位躲避、拾取经验、三选一升级强化火力，
在 Boss 弹幕风暴中活到最后一秒。

完整玩法教学请阅读 **[docs/TUTORIAL.md](docs/TUTORIAL.md)**。

## 🌐 在线游玩

| 项目 | 地址 |
| --- | --- |
| **游戏入口** | https://inamoka244.github.io/NEON-SURVIVORS/ |
| 代码仓库 | https://github.com/inamoka244/NEON-SURVIVORS |
| 部署方式 | GitHub Actions 自动构建 → GitHub Pages |

> 现代浏览器（Chrome / Edge / Firefox / Safari）均可直接运行，桌面端与移动端皆已适配。

## ✨ 游戏特性

- **三种游戏模式** — SURVIVAL（20 分钟标准生存）、ENDLESS（无限缩放）、BOSS RUSH（精英挑战）
- **5 名可解锁特工** — VIPER / TITAN / CIPHER / NOVA / SPECTRE，各有专属起始武器、被动与终极技能
- **3 张主题地图** — 不同难度系数、障碍布局与危险区（电网 / 辐射）
- **7 种武器 + Mk 升级** — 每种武器可升级至 Mk.5，伤害与弹道数量全面成长
- **三选一升级卡池** — common / rare / epic / legendary 四档稀有度
- **5 类敌人 AI** — 追猎者、突袭者、狙击手、暴徒、自爆者，随时间推移逐步解锁登场
- **里程碑 Boss 战** — 第 3 / 7 / 12 / 18 分钟降临巨型 Boss，五连扇形弹幕 + 十六向环形弹幕
- **元进度系统** — Cyber Coins → Cyber Armory 8 项永久升级 → 解锁角色与地图
- **10 项成就** — 完成战斗里程碑即奖励金币
- **本地排行榜** — 记录历史前 20 名 + 生涯作战统计
- **100% 程序化音频** — Web Audio API 实时合成赛博合成波 BGM（124/142 BPM）与全武器音效，零音频素材
- **移动端支持** — 虚拟摇杆 + DASH/ULTIMATE 按钮，触屏设备自动启用

## 🕹️ 操作说明

| 操作 | 键盘 / 鼠标 | 触屏 |
| --- | --- | --- |
| 移动 | `W` `A` `S` `D` 或方向键 | 左下角虚拟摇杆 |
| 瞄准 | 鼠标位置（可开启自动瞄准） | 自动锁定最近敌人 |
| 开火 | 自动开火默认开启（可在设置中改为按住左键开火） | 自动开火 |
| 冲刺 | `Space` / `Shift`（短暂无敌帧） | DASH 按钮 |
| 终极技能 | `E` / `Q`（能量充满后释放） | ULTIMATE 按钮 |
| 暂停 | `Esc` | HUD 暂停按钮 |

## 🧩 游戏系统

### 游戏模式

| 模式 | 说明 |
| --- | --- |
| **SURVIVAL** | 标准协议：坚持 **20 分钟（1200 秒）** 即获胜，结算额外 **+500 Cyber Coins** |
| **ENDLESS** | 无限缩放：敌人强度永续增长，冲击高分 |
| **BOSS RUSH** | 精英挑战：连续迎接巨型 Boss |

### 可玩角色

| 角色 | 称号 | 起始武器 | 被动 | 终极技能 | 解锁条件 |
| --- | --- | --- | --- | --- | --- |
| **VIPER** | Cyber Assassin | Pulse Blaster | 速度 / 暴击强化 | NEON CHRONO BLINK | 初始解锁 |
| **TITAN** | Exo-Juggernaut | Scatter Shocker | 血量 / 护盾 / 护甲强化 | TITAN FORTRESS | 初始解锁 |
| **CIPHER** | Netrunner Hacker | Tesla Arc Gun | 磁吸 / 冷却强化 | OVERLOAD EMP | 累计消灭 150 名敌人 |
| **NOVA** | Quantum Operative | Dual Plasma SMGs | 伤害 / 射速强化 | SUPERNOVA BARRAGE | 击败任意 Boss |
| **SPECTRE** | Void Phantom | Singularity Vortex | 全武器 +1 弹 / 暴伤强化 | SINGULARITY COLLAPSE | 单局得分 50,000+ |

### 战场地图

| 地图 | 难度系数 | 环境特征 | 解锁条件 |
| --- | --- | --- | --- |
| **NEON CITY**（Sector 7 - Lower Slums） | ×1.0 | 两处电网危险区 | 初始解锁 |
| **CYBERNETIC LABORATORY**（Apex Bio-Tech Facility） | ×1.25 | 四座生成器障碍 + 辐射区 | 初始解锁 |
| **ALIEN WASTELAND**（Forbidden Zone Zero） | ×1.5 | 三处危险区，敌人更强 | 单局存活 5 分钟 |

### 武器库

| 武器 | 类别 | 伤害 | 射速（发/秒） | 弹数 | 特性 |
| --- | --- | --- | --- | --- | --- |
| Pulse Blaster | Kinetic | 24 | 4.5 | 1 | 均衡的能量手枪 |
| Dual Plasma SMGs | Rapid Fire | 14 | 11.0 | 2 | 高速双持喷洒 |
| Scatter Shocker | Heavy Burst | 22 | 1.8 | 6 | 近战扇形霰弹 |
| Hyper Railgun | Sniper | 85 | 1.2 | 1 | 无限穿透、无视障碍 |
| Tesla Arc Gun | Chain Energy | 32 | 2.2 | 1 | 链式电弧弹射 3 目标 |
| Micro-Swarm Missiles | Explosive | 45 | 1.5 | 2 | 自动追踪 + 溅射爆炸 |
| Singularity Vortex | Gravity | 18 | 1.0 | 1 | 缓速奇点、持续磨血 |

> 每次升级 Mk 等级：伤害 ×(1 + 0.25×(等级-1))；Mk.3 追加 +1 弹；Mk.5 再 +1 弹且伤害 ×1.35。

### 敌人与 Boss

敌人随时间逐步进化：**1 分钟**后出现突袭者 STALKER，**2 分钟**后出现狙击手 SNIPER，**3 分钟**后出现暴徒 BRUTE，**4 分钟**后出现自爆者 KAMIKAZE。敌人血量与伤害随存活时间线性增长，并叠加地图难度系数。

**Boss 在第 3 / 7 / 12 / 18 分钟降临**（全屏红色警报 + Boss 专属 BGM 变速）。Boss 拥有两套弹幕：五连扇形速射 + 十六向环形弹幕，击败后掉落大量金币、医疗包与磁铁。

### 成长与元进度

- **局内升级**：拾取 XP 水晶升级，从三张卡中挑选——武器 Mk 强化 / 新武器安装 / 10 种属性强化
- **Cyber Armory（永久升级工坊）**：用 Cyber Coins 购买 8 项永久强化（血量 / 伤害 / 速度 / 暴击 / 磁吸 / 护甲 / 金币收益 / 复活次数），跨局生效
- **成就系统**：10 项成就，完成即奖励金币
- **计分公式**：`击杀 ×100 + 存活秒数 ×15 + 伤害 ÷20 + Boss ×2500`（胜利再 +10000）
- **存档**：进度自动保存在浏览器 `localStorage`，无需登录

## 🏗️ 技术架构

| 层 | 技术 | 说明 |
| --- | --- | --- |
| 渲染层 | Canvas 2D + `requestAnimationFrame` | 网格、障碍、敌人、弹幕、粒子、伤害数字全部由 `GameEngine` 绘制，_deltaTime_ 步长限幅 0.1s |
| UI 层 | React 19 + Tailwind CSS 4 | 主菜单 / HUD / 弹窗全部为 React 组件，以 30Hz 从引擎轮询快照 |
| 音频层 | Web Audio API | 振荡器 + 噪声缓冲实时合成 BGM 与音效，三通道音量（Master / Music / SFX） |
| 数据层 | `localStorage` | 8 个 `neon_survivors_*` 键：金币、元升级、解锁、成就、排行榜、设置、生涯统计 |
| 构建 | Vite 7 + `vite-plugin-singlefile` | 产物为**单文件 `dist/index.html`**（约 389 KB / gzip 104 KB），任意静态托管可运行 |

## 📁 项目结构

```text
NEON-SURVIVORS/
├── .github/workflows/deploy.yml   # GitHub Pages 自动部署工作流
├── index.html                     # 入口 HTML（内联赛博 UI 样式）
├── package.json
├── tsconfig.json
├── vite.config.ts                 # singlefile 打包 + @ 别名
├── LICENSE
└── src/
    ├── main.tsx                   # React 挂载入口
    ├── App.tsx                    # 屏幕状态机 + 模态路由 + 引擎生命周期
    ├── index.css
    ├── game/                      # —— 纯游戏逻辑（不依赖 React）
    │   ├── engine.ts              # GameEngine：主循环 / AI / Boss / 渲染
    │   ├── constants.ts           # 武器 / 角色 / 地图数据表
    │   ├── upgrades.ts            # 升级卡池生成
    │   └── input.ts               # 键鼠 / 触屏输入管理器
    ├── components/                # —— 13 个 UI 组件
    │   ├── MainMenu.tsx  HUD.tsx  PauseMenu.tsx  GameOverModal.tsx
    │   ├── CharacterSelectModal.tsx  MapSelectModal.tsx
    │   ├── LevelUpModal.tsx  ArmoryModal.tsx  SettingsModal.tsx
    │   ├── AchievementsModal.tsx  LeaderboardModal.tsx
    │   ├── BossWarning.tsx  TouchControls.tsx
    ├── services/
    │   ├── audio.ts               # 程序化音频合成器
    │   └── storage.ts             # localStorage 存档管理
    ├── types/game.ts              # 全局类型定义
    └── utils/cn.ts                # className 合并工具
```

## 💻 本地开发

**环境要求**：Node.js ≥ 20.19（推荐 22+）与 npm。

```bash
git clone https://github.com/inamoka244/NEON-SURVIVORS.git
cd NEON-SURVIVORS
npm install        # 安装依赖（版本已在 package.json 中精确锁定）
npm run dev        # 开发服务器，默认 http://localhost:5173
npm run build      # 产出单文件 dist/index.html
npm run preview    # 本地预览生产构建
```

## 🚀 部署说明

仓库内置 GitHub Actions 工作流 `.github/workflows/deploy.yml`：

1. 每次向 `main` 分支推送代码即自动触发：安装依赖 → `vite build` → 上传构建产物 → 部署到 GitHub Pages
2. 部署完成后即可通过 https://inamoka244.github.io/NEON-SURVIVORS/ 访问
3. 也可以在 Actions 页面手动触发（`workflow_dispatch`）

> 首次部署需要仓库开启 Pages：**Settings → Pages → Build and deployment → Source 选择 “GitHub Actions”**。

## 📚 游戏教程

从第一局到通关 20 分钟、从解锁角色到 Mod 开发——完整教程见 **[docs/TUTORIAL.md](docs/TUTORIAL.md)**，内含：

- 新手 5 分钟上手指南与全按键表
- 三模式 / 五角色 / 三地图 / 七武器数据详解
- 敌人图鉴、刷新规则与成长曲线公式
- Boss 里程碑弹幕机制与掉落表
- Cyber Armory 8 项永久升级成本公式与加点推荐
- 计分公式、成就清单与存档结构
- 开发者指南：如何新增武器 / 角色 / 地图，难度调参位置

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。© 2026 Ahmed Diwani (inamoka244)
