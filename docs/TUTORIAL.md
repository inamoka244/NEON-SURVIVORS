# NEON SURVIVORS 完整游戏教程

> 在线即玩：**https://inamoka244.github.io/NEON-SURVIVORS/**
>
> 本文是游戏的完整玩法手册与开发者指南。快速了解请先看 [README](../README.md)。

---

## 目录

1. [新手上路：你的第一局](#1-新手上路你的第一局)
2. [完整操作说明](#2-完整操作说明)
3. [三种游戏模式](#3-三种游戏模式)
4. [特工攻略（可玩角色）](#4-特工攻略可玩角色)
5. [地图攻略](#5-地图攻略)
6. [武器详解](#6-武器详解)
7. [升级卡池与稀有度](#7-升级卡池与稀有度)
8. [敌人图鉴](#8-敌人图鉴)
9. [Boss 里程碑攻略](#9-boss-里程碑攻略)
10. [拾取物一览](#10-拾取物一览)
11. [元进度：金币与 Cyber Armory](#11-元进度金币与-cyber-armory)
12. [成就系统](#12-成就系统)
13. [计分与排行榜](#13-计分与排行榜)
14. [存档说明](#14-存档说明)
15. [移动端玩法](#15-移动端玩法)
16. [20 分钟生存时间线（进阶策略）](#16-20-分钟生存时间线进阶策略)
17. [开发者指南](#17-开发者指南)

---

## 1. 新手上路：你的第一局

1. 打开游戏后进入主菜单，默认选择 **SURVIVAL**（标准生存模式）。
2. 默认特工为 **VIPER**（Cyber Assassin），默认地图为 **NEON CITY**，直接点 START 即可开局。
3. 开局后你只需要关心三件事：
   - **走位**：用 WASD / 方向键移动，武器会**自动开火**（默认开启，无需按键）；
   - **升级**：击杀敌人会掉落蓝色 XP 水晶，靠近自动拾取，攒满经验条即弹出**三选一**升级卡；
   - **血量**：左下角红色为生命值（HP）、蓝色为护盾（SHIELD）。护盾被打空后 3 秒才开始回复，本体生命回复很慢（基础 0.5/秒），所以**躲弹幕比硬扛更重要**。
4. SURVIVAL 模式的目标是**存活 20 分钟（1200 秒）**。死亡不扣除已获得的金币——金币在拾取瞬间就已入账存档。
5. 死亡或胜利后出现结算画面：最终得分、金币、武器配置一目了然，点 **REDEPLOY AGENT** 立即再战。

**新手建议**：前几局不要贪输出，优先在升级卡里选 **Cyber-Biotic Core**（+30 生命并回复 40）和 **Tachyon Thrusters**（加速）这类生存向强化，先学会「绕圈拉怪」——让敌人聚成一列跟在你身后，再回头清理。

## 2. 完整操作说明

| 操作 | 键盘 / 鼠标 | 触屏 |
| --- | --- | --- |
| 移动 | `W` `A` `S` `D` 或方向键（斜向自动归一化） | 左下角虚拟摇杆 |
| 瞄准 | 鼠标位置朝向（可在设置中开启自动瞄准，自动锁定 750px 内最近敌人） | 自动瞄准最近敌人 |
| 开火 | **自动开火默认开启**；在设置中关闭后需按住左键射击 | 自动开火 |
| 冲刺 DASH | `Space` / 左 `Shift` / 右 `Shift` | DASH 按钮 |
| 终极技能 ULTIMATE | `E` 或 `Q`（能量充满后亮起） | ULTIMATE 按钮 |
| 暂停 | `Esc` 或右上角按钮 | HUD 暂停按钮 |

**冲刺机制**：冲刺持续 0.22 秒、速度为移动的 2.8 倍，冷却 2.2 秒；冲刺期间与结束后 0.1 秒内**完全无敌**，并留下残影轨迹。冲刺方向为你当前移动方向（静止时朝准星方向）。

**终极技能机制**：每次命中敌人积攒 **1.2 点**能量，满 100 点即可释放，释放后持续 4 秒（各角色效果不同，见下文）。

**其他**：敌人接触伤害按帧结算（接触即持续掉血）；护甲按百分比减免伤害；击杀不给金币的话金币在拾取时即刻入账，可放心规避风险。

## 3. 三种游戏模式

| 模式 | 目标 | 说明 |
| --- | --- | --- |
| **SURVIVAL** | 存活 20 分钟 | 唯一有胜利结算的模式。坚持到 1200 秒即获胜，结算额外 **+500 Cyber Coins** |
| **ENDLESS** | 冲击高分 | 无胜利终点，敌人强度随时间无限增长，考验极限运营 |
| **BOSS RUSH** | 冲击高分 | 无胜利终点；当前版本下敌人与 Boss 刷新逻辑与 ENDLESS 相同，以更「Boss 战体验」为定位 |

> 三种模式下 Boss 里程碑（第 3 / 7 / 12 / 18 分钟）都会照常触发；区别只在 SURVIVAL 会在 20 分钟结算胜利。

## 4. 特工攻略（可玩角色）

| 特工 | 称号 | 起始武器 | 被动（实际数值） | 终极技能 | 解锁条件 |
| --- | --- | --- | --- | --- | --- |
| **VIPER** | Cyber Assassin | Pulse Blaster | 移速 340、暴击率 20%、暴击倍率 2.2 | **NEON CHRONO BLINK** | 初始解锁 |
| **TITAN** | Exo-Juggernaut | Scatter Shocker | 生命 160、护盾 80、护甲 15%、移速 275 | **TITAN FORTRESS** | 初始解锁 |
| **CIPHER** | Netrunner Hacker | Tesla Arc Gun | 磁吸 210、冷却缩减 20%、生命 90 | **OVERLOAD EMP** | 累计消灭 **150** 名敌人 |
| **NOVA** | Quantum Operative | Dual Plasma SMGs | 伤害 ×1.25、攻速 ×1.20、穿透 +1 | **SUPERNOVA BARRAGE** | 击败任意 **Boss** |
| **SPECTRE** | Void Phantom | Singularity Vortex | 全武器 +1 弹、暴击倍率 2.6、暴击率 15%、生命 110 | **SINGULARITY COLLAPSE** | 单局得分 **50,000+** |

### 终极技能效果详解

- **NEON CHRONO BLINK（VIPER）**：向 360° 方向喷射 **36 发**等离子弹（每发 65 伤害、穿透 3 个目标），瞬间清空贴脸包围圈。
- **TITAN FORTRESS（TITAN）**：400px 范围内所有敌人受 **140 × 伤害加成** 并被大力击退，同时**清除全场敌方弹幕**——被 Boss 弹幕困住时的保命神技。
- **OVERLOAD EMP（CIPHER）**：全场敌人受 **120 × 伤害加成** 并**瘫痪 2.5 秒**，同时清除敌方弹幕。
- **SUPERNOVA BARRAGE（NOVA）**：在角色周围 ±600px 范围内召唤 **8 次轨道轰炸**（每 150ms 一次，半径 120、伤害 180 × 伤害加成）。
- **SINGULARITY COLLAPSE（SPECTRE）**：发射 **3 枚巨型奇点弹**（120 伤害、无限穿透），缓慢推进吞噬整片敌群。

> 解锁进度基于**生涯统计**（累计击杀 / 累计 Boss 击杀 / 单局最高分），跨局累计、不会丢失。

## 5. 地图攻略

| 地图 | 难度系数 | 危险区 | 障碍物 | 解锁条件 |
| --- | --- | --- | --- | --- |
| **NEON CITY**（Sector 7 - Lower Slums） | ×1.0 | 左右两侧电网（半径 45，持续伤害） | 2 屏障 + 2 柱 + 2 板条箱 | 初始解锁 |
| **CYBERNETIC LABORATORY**（Apex Bio-Tech Facility） | ×1.25 | 上下两处辐射区（半径 60） | 四角 4 座生成器 | 初始解锁 |
| **ALIEN WASTELAND**（Forbidden Zone Zero） | ×1.5 | 2 辐射（半径 70）+ 中心 1 电网（半径 50），伤害更高 | 2 柱 + 2 屏障 | **单局存活 5 分钟** |

**要点**：

- 难度系数会同时放大敌人的**血量（×35%/分钟 × 系数）与伤害（×25%/分钟 × 系数）**——ALIEN WASTELAND 的敌人明显更硬更疼，但掉落与 XP 也同源，适合冲分。
- 危险区（电网 / 辐射）按帧持续掉血，站桩输出时务必绕开。
- 障碍物会阻挡**玩家、敌人与非 Railgun 弹道**，可以用来卡位——但也会挡住你自己的火力，Railgun 是唯一无视障碍的武器。

## 6. 武器详解

| 武器 | 类别 | 伤害 | 射速（发/秒） | 弹数 | 弹速 | 穿透 | 特性 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Pulse Blaster** | Kinetic | 24 | 4.5 | 1 | 720 | 1 | 均衡可靠的能量手枪 |
| **Dual Plasma SMGs** | Rapid Fire | 14 | 11.0 | 2 | 800 | 1 | 双持高射速，贴脸火力倾泻 |
| **Scatter Shocker** | Heavy Burst | 22 | 1.8 | 6 | 640 | 2 | 0.42 rad 宽扇形霰弹，清杂神器 |
| **Hyper Railgun** | Sniper | 85 | 1.2 | 1 | 1600 | **999** | 电磁轨穿透一切，**无视障碍物** |
| **Tesla Arc Gun** | Chain Energy | 32 | 2.2 | 1 | 900 | 1 | 命中后链式电弧弹射 **3 目标**（伤害 0.75×、每跳 ×0.8、最远 220px） |
| **Micro-Swarm Missiles** | Explosive | 45 | 1.5 | 2 | 520 | 1 | **自动追踪**（转向率 0.15），命中爆炸（半径 65、溅射 0.8×伤害） |
| **Singularity Vortex** | Gravity | 18 | 1.0 | 1 | 220 | **999** | 缓速奇点（存活 3.5 秒、半径 24），贴身持续磨血 |

### Mk 等级成长公式

- 每级伤害：`基础伤害 × (1 + 0.25 × (等级 - 1))`；
- **Mk.3**：弹数 **+1**；
- **Mk.5**：弹数再 **+1**，且伤害 ×1.35；
- 每把武器最高 **Mk.5**，最多同时装备 **4 把**武器。

以 Scatter Shocker 为例：Mk.5 时伤害 22 × 2 × 1.35 ≈ 59.4/发、8 弹、宽扇形——这就是「清屏」的雏形。

## 7. 升级卡池与稀有度

每次升级从卡池中**随机抽 3 张不重复**的卡（从升级弹窗三选一）：

- **武器 Mk 升级**：已装备武器可继续升级（Mk.2 = rare 蓝，Mk.3/4 = epic 紫，Mk.5 = legendary 金）；
- **新武器安装**：装备数 < 4 时，未装备武器以 epic 卡出现（标题为 `INSTALL: 武器名`）；
- **属性强化**（10 种）：

| 属性卡 | 稀有度 | 效果 |
| --- | --- | --- |
| Plasma Overcharge | rare | 全武器伤害 +15% |
| Neural Overclocking | rare | 攻速 +14% |
| Cyber-Biotic Core | common | 最大生命 +30 并立即回复 40 HP |
| Deflector Matrix | rare | 最大护盾 +25 并立即回复 25 护盾 |
| Tachyon Thrusters | common | 移速 +30，冲刺冷却 ×0.85 |
| Targeting Sub-Routine | epic | 暴击率 +8%、暴击倍率 +0.4 |
| Quantum Vacuum Siphon | common | 拾取磁吸半径 +65 |
| Splitter Capacitor | **legendary** | **全武器弹数 +1** |
| Depleted Uranium Core | rare | 全武器穿透 +1、弹速 +10% |
| Nanite Repair Swarm | rare | 生命回复 +1.5/秒 |

**优先级建议**：前期 HP/移速保命 → 中期 Splitter Capacitor / Depleted Uranium Core 起量 → 后期 Plasma Overcharge 与 Targeting Sub-Routine 放大暴击收益。

## 8. 敌人图鉴

| 敌人 | 血量 | 速度 | 接触伤害 | XP | 金币 | 行为 |
| --- | --- | --- | --- | --- | --- | --- |
| **CHASER** 追猎者 | 45 | 160 | 12 | 10 | 3 | 直线追击 |
| **STALKER** 突袭者 | 65 | 210 | 18 | 18 | 5 | 距离 <180px 时蓄力**突进（×2.8 速度）**，每 3 秒一次 |
| **SNIPER** 狙击手 | 50 | 140 | 15 | 22 | 6 | 保持 260–420px 距离风筝，500px 内每 2.2 秒射击（一发 18 伤害） |
| **BRUTE** 暴徒 | 220 | 110 | 28 | 45 | 12 | 每 4.5 秒在 220px 内**重砸地面**（半径 140、22 伤害 + 震屏） |
| **KAMIKAZE** 自爆者 | 35 | 230 | 30 | 15 | 4 | 冲到 40px 内**自爆**（爆炸半径 90、35 伤害 + 直击 32） |

### 刷新规则与成长曲线

- 刷新间隔随时间缩短：`max(0.35, 1.2 − 存活分钟/600 × 0.7)` 秒——**10 分钟时达到最快的 0.35 秒**；
- 同屏敌人数上限 **90**；
- 敌人血量成长：`45 × (1 + 分钟 × 0.35) × 地图系数`，伤害成长：`12 × (1 + 分钟 × 0.25) × 地图系数`；
- 类型解锁时间线：**1 分钟**后 STALKER、**2 分钟**后 SNIPER、**3 分钟**后 BRUTE、**4 分钟**后 KAMIKAZE 陆续混入刷新池。

## 9. Boss 里程碑攻略

- Boss 在 **第 3 / 7 / 12 / 18 分钟**降临，全屏红色警报「EMERGENCY THREAT PROTOCOL」+ 音乐切换 142 BPM Boss 战节奏；
- **第 3 分钟：CYBER-MECH TITAN**（血量 3500 × 地图系数）；
- **第 7 / 12 / 18 分钟：BIO-SYNTH OVERLORD**（血量 6500 × 地图系数）；
- Boss 属性：接触伤害 35，半径 42，掉落 **3 × 25 金币 + 大医疗包 + 磁铁**，并提供 200 XP；
- **双弹幕体系**：每 1.8 秒一次**五连扇形速射**（每发 14 伤害），每 5.5 秒一次**十六向环形弹幕**（每发 16 伤害）。

**打法要点**：

1. 环形弹幕出现前 Boss 会震屏蓄力——用冲刺的无敌帧从弹缝中穿出；
2. 别贪输出：Boss 战期间小怪仍在刷新（上限 90），优先清出撤离空间；
3. TITAN / CIPHER 的终极技能可以清除全场敌方弹幕，留到 Boss 环形弹幕时释放收益最大；
4. 击败 Boss 即解锁 NOVA 特工，并推进对应成就。

## 10. 拾取物一览

| 拾取物 | 颜色 | 掉落概率 | 效果 |
| --- | --- | --- | --- |
| XP 水晶 | 青色菱形 | 100% | 增加经验，满条升级 |
| Cyber Coin | 琥珀圆币 | 22% | 金币 +（3–12，随敌种不同），拾取即入账存档 |
| 医疗包 | 绿色 | 4% | 回复 35 HP |
| 护盾充电 | 蓝色 | 2% | 回复 40 护盾 |
| 磁铁 | 紫色 | 1.2% | **全场拾取物瞬间吸附** |
| EMP 核弹 | 粉色 | 0.8% | **清除全场非 Boss 敌人**（Boss 受 200 伤害） |

磁吸范围（基础 110）内的拾取物会被主动拉向玩家，磁吸半径越大「扫地」效率越高。

## 11. 元进度：金币与 Cyber Armory

金币（Cyber Coins）是跨局货币，用于在主菜单 **ARMORY / SHOP** 购买 8 项永久升级：

| 永久升级 | 效果（每级） | 最大等级 | 首价 | 价格倍率 |
| --- | --- | --- | --- | --- |
| Nano Plating | 最大生命 +15 | 5 | 150 | ×1.8 |
| Overcharged Capacitor | 全武器伤害 +10% | 5 | 200 | ×1.9 |
| Cybernetic Thrusters | 移速 +25 | 5 | 120 | ×1.7 |
| Synaptic Targeting | 暴击率 +4% | 5 | 180 | ×1.8 |
| Flux Magnetizer | 磁吸半径 +35 | 5 | 100 | ×1.6 |
| Dermal Subdermal Weave | 护甲 +5% | 5 | 220 | ×2.0 |
| Crypto Siphon | 金币获取 +15% | 5 | 160 | ×1.8 |
| Quantum Reconstructor | **每局复活次数 +1** | 2 | 800 | ×2.5 |

- 价格公式：`round(首价 × 价格倍率^当前等级)`——越买越贵，后期一项升满需要数万金币；
- 新存档赠送 **100 金币**；
- **加点推荐**：先买 Quantum Reconstructor（复活容错）→ Flux Magnetizer + Cybernetic Thrusters（拾取与生存）→ Overcharged Capacitor / Synaptic Targeting（输出）→ Nano Plating 补底。

## 12. 成就系统

| 成就 | 条件 | 奖励 |
| --- | --- | --- |
| First Blood | 首次击杀 | 50 |
| Swarm Slayer | 累计消灭 500 名敌人 | 200 |
| Titan Dismantler | 击败 CYBER-MECH TITAN | 400 |
| Bio-Synth Purifier | 击败 BIO-SYNTH OVERLORD | 600 |
| Neon Veteran | 单局存活 5 分钟 | 250 |
| Apex Survivor | 单局存活 10 分钟 | 500 |
| Crypto Baron | 累计收集 1,000 金币 | 300 |
| Full Arsenal | 同时装备 4 把武器 | 250 |
| Critical Overdrive | 累计 100 次暴击 | 200 |
| Infinite Protocol | ENDLESS 模式达到第 15 波 | 500 |

> 注：Full Arsenal 与 Infinite Protocol 的计数埋点已预留、将在后续版本接线（见开发者指南）；当前版本以其余 8 项为准。

## 13. 计分与排行榜

**得分公式**：`击杀 ×100 + 存活秒数 ×15 + 总伤害 ÷20 + Boss 击杀 ×2500`；胜利结算画面额外 **+10,000**。

- 排行榜（LEADERBOARD）本地记录**前 20 名**：模式、地图、特工、击杀、时长与日期；
- 同时展示生涯统计：总击杀、总时长、Boss 击杀数、总局数。

## 14. 存档说明

所有进度保存在浏览器 `localStorage`（无需登录、不上传服务器）：

| 存档键 | 内容 |
| --- | --- |
| `neon_survivors_coins` | 金币余额 |
| `neon_survivors_meta_upgrades` | Cyber Armory 永久升级等级 |
| `neon_survivors_characters` | 已解锁特工 |
| `neon_survivors_maps` | 已解锁地图 |
| `neon_survivors_achievements` | 成就进度 |
| `neon_survivors_highscores` | 排行榜（Top 20） |
| `neon_survivors_settings` | 音量与游戏设置 |
| `neon_survivors_stats` | 生涯统计 |

存档绑定浏览器 + 域名：换浏览器 / 清除站点数据会重置进度。想「重新开始」时在控制台执行 `localStorage.clear()` 后刷新即可。

## 15. 移动端玩法

- 触屏设备会**自动显示**虚拟控件（也可在设置中手动开关 ON-SCREEN TOUCH CONTROLS）；
- 左下角摇杆移动（推动幅度越大速度越快），右下角 **DASH** / **ULTIMATE** 按钮；
- 触屏下瞄准依赖**自动瞄准**，建议在设置中保持 AUTO-AIM TARGETING 开启；
- 建议横屏游玩；如画面卡顿，可在设置中关闭 SCREEN SHAKE 与伤害数字。

## 16. 20 分钟生存时间线（进阶策略）

| 时间段 | 局势 | 策略 |
| --- | --- | --- |
| **0–3 分钟** | 只有追猎者，刷新间隔 1.2→1.0 秒 | 绕圈聚怪、贴近输出，攒出第一把 Mk.3；XP 别浪费在地图边缘 |
| **3 分钟** | **Boss 1：CYBER-MECH TITAN** | 留冲刺躲环形弹幕；绕 Boss 走弧线，让扇形弹射向空旷处 |
| **3–7 分钟** | 突袭者 / 狙击手入场 | 狙击手优先击杀（放风筝很烦）；借障碍卡位反打 |
| **7 分钟** | **Boss 2：BIO-SYNTH OVERLORD**（血量近翻倍） | 确保 4 武器齐全、Splitter Capacitor 落袋；魔法弹幕用无敌帧硬穿 |
| **7–12 分钟** | 暴徒 + 自爆者混编，刷新逼近 0.5 秒 | 移速与磁吸是生命线；自爆者接近音效/视觉提示时提前侧移 |
| **12 分钟** | **Boss 3** | 检查复活次数（Quantum Reconstructor）是否还够 |
| **12–18 分钟** | 伤害成长开始失控 | 只走位清边角，中央留给 XP；保 Ult 能量至 100 待命 |
| **18 分钟** | **Boss 4** | 最后的坎：终极技能留给环形弹幕瞬间，无敌帧过弹幕缝隙 |
| **18–20 分钟** | 黎明前最黑暗 | 心态放稳，绕大圈拉火车，撑过 1200 秒即 **APEX SURVIVOR** |

## 17. 开发者指南

### 文件地图

| 文件 | 职责 |
| --- | --- |
| `src/game/engine.ts` | `GameEngine`：RAF 主循环（delta 上限 0.1s）、玩家/武器/弹道/敌人/拾取/粒子更新、Boss AI、刷怪与难度缩放、Canvas 渲染 |
| `src/game/constants.ts` | `WEAPONS` / `CHARACTERS` / `MAPS` 三张数据表 |
| `src/game/upgrades.ts` | `generateUpgradeOptions(player)`：武器 Mk / 新武器 / 10 属性卡 → 洗牌抽 3 |
| `src/game/input.ts` | `InputManager`：键鼠监听、WASD+方向键、触屏摇杆字段、Esc 暂停回调 |
| `src/services/storage.ts` | `storageManager`：金币 / 元升级 / 解锁 / 成就 / Top20 排行 / 设置 / 生涯统计 + `recordRun()` 结算与解锁判定 |
| `src/services/audio.ts` | `soundManager`：100% 程序化 WebAudio——124/142 BPM 合成波序列器 + 全武器音效 |
| `src/App.tsx` | 屏幕状态机（menu/playing/game_over）+ 模态路由 + 30Hz HUD 轮询 |
| `src/components/*.tsx` | 13 个 UI 组件（菜单、HUD、各弹窗、Boss 警报、触屏控件） |
| `src/types/game.ts` | 全部类型定义 |

### 如何扩展

- **新增武器**：在 `constants.ts` 的 `WEAPONS` 中按 `WeaponDef` 增加条目（含 5 条 `levelDescriptions`），并加入 `upgrades.ts` 的 `allWeaponIds` 列表；音效在 `audio.ts` 的 `playShoot` switch 中补一段合成器即可。
- **新增特工**：向 `CHARACTERS` 添加 `CharacterDef`（`statModifiers` 会直接合并进玩家属性），解锁逻辑在 `storage.recordRun()` 的 `unlockCharacter` 调用处。
- **新增地图**：向 `MAPS` 添加 `MapData`（含 `obstacles` / `hazards` 坐标），解锁逻辑同样在 `recordRun()`（如 `timeSurvived >= 300 → unlockMap('alien_wasteland')`）。
- **难度调参**：刷新间隔与敌人数上限在 `engine.ts` 的 `updateSpawning()`；血量/伤害成长曲线在 `spawnEnemyWave()` 的 `hpScale` / `dmgScale`；Boss 血量与里程碑在 `spawnBoss()`。
- **UI 主题**：霓虹配色、扫描线、辉光样式集中在 `index.html` 的内联 `<style>` 与 Tailwind 类中。

### 预留扩展点（当前版本未接线）

- `shield_bearer` 敌人类型与 `boss_dreadnought` 类型已定义、行为尚未实现（第 12/18 分钟里程碑当前与第 7 分钟一样刷新 BIO-SYNTH OVERLORD）；
- `waveNumber` 字段已声明但未递增，ENDLESS 的「波次」与成就 Infinite Protocol 的计数埋点待接入；
- Full Arsenal 成就（4 武器）的自动计数待接入；
- `quality` 设置项已有字段但暂无 UI 开关。

---

祝突围顺利，特工。**SEE YOU IN THE GRID.**
