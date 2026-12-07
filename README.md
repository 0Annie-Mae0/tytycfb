# Catfishing for Cash — Writer & Content Guide

Welcome to the content & architecture guide for **Catfishing for Cash**, a React + TypeScript interactive fiction engine. This guide explains where everything lives and how to write new scenes, random events, characters, images/assets, and operator skins without breaking the engine or UI themes.

---

## Table of Contents

1. [Quick Start & Development Commands](#1-quick-start--development-commands)
2. [Project Structure at a Glance](#2-project-structure-at-a-glance)
3. [Writing Story Scenes (`src/scenes/sceneGraph.ts`)](#3-writing-story-scenes-srcscenesscenegraphts)
4. [Formatting Prose, Chat Streams & Themes](#4-formatting-prose-chat-streams--themes)
5. [Writing Random Gaming & Discord Events (`src/engine/gameEvents.ts`)](#5-writing-random-gaming--discord-events-srcenginegameeventsts)
6. [Tracking State, Stats, Flags & Progression](#6-tracking-state-stats-flags--progression)
7. [Adding Images & Visual Assets (`public/images/` & `src/data/assets.ts`)](#7-adding-images--visual-assets-publicimages--srcdataassetsts)
8. [Adding Operator Skins (`src/data/skins.ts`)](#8-adding-operator-skins-srcdataskinsts)
9. [Writer's Pre-Publish Checklist](#9-writers-pre-publish-checklist)

---

## 1. Quick Start & Development Commands

```bash
# Install dependencies
npm install

# Start the local dev server (http://localhost:3000)
npm run dev

# Run engine & scene validation unit tests
npx tsx --test src/engine/engine.test.ts

# Type-check TypeScript
npm run lint

# Build for production (outputs to ./dist)
npm run build
```

### Useful URL Shortcuts for Testing Scenes
While the dev server is running, you can jump directly to any scene ID using query parameters (the sidebar automatically expands when jumping past character creation):

- Jump to a specific scene: `http://localhost:3000/?scene=scene_daily_loop`
- Skip the intro/creation directly to Scene 1: `http://localhost:3000/?autostart=1`

---

## 2. Project Structure at a Glance

| File / Folder | Purpose |
| :--- | :--- |
| `src/scenes/sceneGraph.ts` | **Main story script.** All fixed scenes, branching dialogue, daily hub activities, orbiter routes, and the skin shop. |
| `src/engine/gameEvents.ts` | **Random event pools** for *Play Games* and *Text in Discord Servers* (including persona-exclusive events and random skin gifts). |
| `src/data/assets.ts` | **Asset manifest** mapping short image keys (e.g., `'bg_discord_night'`) to file paths and placeholder descriptions. |
| `public/images/` | **Image files folder** where `.png`/`.jpg`/`.webp` assets are placed. |
| `src/data/skins.ts` | **Operator skins catalog** (names, icons, prices, categories, stat boosts). |
| `src/types/game.ts` | **TypeScript definitions** for `GameState`, `GameFlags`, `Scene`, `SceneChoice`, `EventResult`, and `SkinItem`. |
| `src/engine/gameEngine.ts` | **Core engine** (`createInitialState`, progression formulas, `getPortraitInfo`, save/load/undo, and input handlers). |
| `src/engine/engine.test.ts` | **Automated tests**, including a check that every scene in `SCENE_GRAPH` renders properly. |
| `src/index.css` | **Theme & prose CSS** (Chat streams, internal thoughts, dark/light theme classes). |

---

## 3. Writing Story Scenes (`src/scenes/sceneGraph.ts`)

Every playable moment in the main story lives inside the `SCENE_GRAPH` object in `src/scenes/sceneGraph.ts`. Each entry is keyed by a unique scene ID.

### Basic Scene Template

```ts
my_new_scene: {
  id: 'my_new_scene',
  image: 'bg_discord_night', // Optional key from src/data/assets.ts
  onEnter: (s: GameState) => {
    // Optional: runs automatically as soon as the player enters this scene
    s.rep += 5;
  },
  text: (s: GameState) => `
    <p>Paragraphs are written as HTML strings. You can reference player variables like ${s.personaName} or ${s.playerName}.</p>
    <p class="internal-thought">Use internal-thought for italicized inner monologue.</p>
  `,
  choices: [
    {
      text: 'Button label shown to the player',
      hint: '+1 Soft, +$15 Cash', // Optional right-aligned badge
      condition: (s) => s.soft >= 2, // Optional: hide choice unless true
      action: (s) => {
        // Optional: mutate state when clicked
        s.soft += 1;
        s.money += 15;
        s.flags.myCustomFlag = true;
      },
      target: 'next_scene_id' // Must match an existing key in SCENE_GRAPH
    }
  ]
},
```

### Field Reference

- **`id`**: Must match the object key in `SCENE_GRAPH`.
- **`image`** *(optional)*: A key defined in `ASSET_MANIFEST` (`src/data/assets.ts`).
- **`onEnter(state)`** *(optional)*: Runs when transitioning into the scene. Avoid mutating time-of-day here if the user might reload, or handle time advancement inside the exit `choice.action` using `s.timeOfDay = advanceTimeOfDay(s.timeOfDay)`.
- **`text`**: Either a static string or `(s: GameState) => string` returning HTML.
- **`inputs`** *(optional)*: Renders text input boxes above the choice buttons.
  > **Important:** Input values are read in `src/engine/gameEngine.ts` inside `executeChoice()`. Existing supported input IDs are `'char-name-input'` (`playerName`), `'acc-name'` (`accountName`), and `'per-name'` (`personaName`). If you add a new input ID, also wire it up in `executeChoice()` inside `src/engine/gameEngine.ts`.
- **`choices`**: Array of player options:
  - `text`: Button text.
  - `target`: Scene ID to transition to.
  - `hint` *(optional)*: Small badge on the right side of the button showing stat/cash effects or route hints.
  - `condition(state)` *(optional)*: Return `true` to show the button, `false` to hide it.
  - `action(state)` *(optional)*: Runs when the player clicks this choice, right before moving to `target`.

### Branching Based on Persona or Flags

Inside `text: (s) => ...`, you can customize prose by `s.personaType` (`'soft' | 'goth' | 'egirl'`), `s.flags`, or stats:

```ts
text: (s: GameState) => {
  const greeting =
    s.personaType === 'goth'
      ? '...you look pathetic today.'
      : s.personaType === 'soft'
        ? 'aww, did you miss me? 🥺'
        : 'hey losers, guess who just logged on~ 💅';

  return `
    <div class="chat-stream">
      <div class="chat-line"><span class="chat-sender sender-player">${s.personaName}:</span> ${greeting}</div>
    </div>
    ${s.flags.thighHighsWorn ? '<p>The knit thigh-highs hug your legs under the desk.</p>' : ''}
  `;
}
```

---

## 4. Formatting Prose, Chat Streams & Themes

The app supports both **Dark Mode** and **Light Mode**. To keep text readable in both themes, **use semantic CSS classes instead of hardcoded inline colors** (like `style="color: #fff;"` or `style="background: #0d0f17;"`).

### Built-In HTML & CSS Classes

| Element / Effect | Markup |
| :--- | :--- |
| Scene Heading | `<h3 class="scene-heading">Your Title</h3>` |
| Standard Paragraph | `<p>Narrative text here.</p>` |
| Internal Thought | `<p class="internal-thought">Private thought or reflection...</p>` |
| Chat Window | `<div class="chat-stream"> ... </div>` |
| Chat Message | `<div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> message text</div>` |
| Voice / Audio Clip | `<div class="audio-bubble"><span class="audio-play-icon">▶</span> 0:04 · "hey~"</div>` |
| Reward Summary Box | `<div class="event-rewards-box"><span class="event-reward-tag reward-rep">✨ +10 Reputation</span></div>` |
| Event Banner | `<div class="event-banner banner-discovery"><span class="banner-icon">🔓</span><div><div class="banner-title">Title</div><div class="banner-desc">Details</div></div></div>` |

### Available Chat Sender Classes (`sender-*`)
Use these inside `<span class="chat-sender ...">` so character names automatically get high-contrast signature colors in both Dark and Light modes:

- `sender-player` (Player's persona — pink/rose)
- `sender-gomez` (Gomez — purple)
- `sender-dominic` (Dominic — cool slate)
- `sender-felix` (Felix — indigo)
- `sender-adrian` (Adrian — emerald)
- `sender-dave` (Dave — amber/gold)
- `sender-kev` (Kev / friendly regulars — green)
- `sender-stranger` (Random lobby/server users — red/crimson)
- `egirl` (Other e-girls — pink/rose)

---

## 5. Writing Random Gaming & Discord Events (`src/engine/gameEvents.ts`)

Random repeatable events for **Play Games** (`action_play_games`) and **Text in Discord Servers** (`action_text_discord`) are generated in `src/engine/gameEvents.ts`:

- `generateGamingEvent(state)` awards **15–20 Reputation**, occasional **$5–$15 Cash**, and applies **+1 stat boost** if the player has a skin equipped.
- `generateDiscordEvent(state)` awards **1–5 Reputation** and **$5–$10 Cash**.

### Adding General, Orbiter, or Persona-Exclusive Events

Inside `generateGamingEvent` or `generateDiscordEvent`, events are pushed into the `events` array before one is picked at random:

1. **General Event** — Add directly to the initial `const events = [ ... ]` array.
2. **Orbiter-Specific Event** — Push inside a discovery check:
   ```ts
   if (state.discoveredRegulars?.dominic) {
     events.push({
       title: "Dominic's Private Challenge",
       involvedRegular: 'dominic',
       narrative: `...`,
       chatLogs: [
         { sender: 'Dominic_V', senderClass: 'sender-dominic', message: `...` }
       ]
     });
   }
   ```
3. **Persona-Exclusive Event** — Push inside `if (archetype === 'soft')`, `else if (archetype === 'goth')`, or `else if (archetype === 'egirl')`:
   ```ts
   } else if (archetype === 'goth') {
     events.push({
       title: '🖤 Goth Persona Exclusive: My New Goth Scene',
       narrative: `...`,
       chatLogs: [ ... ]
     });
   }
   ```
4. **Unlocking Hub Activities or Gifting Skins** — Discord events can set `unlocksVoiceTraining: true` or `unlocksWorkout: true`, and either event pool can set `giftedSkinId: 'skin_id'` to award an unowned skin automatically.

---

## 6. Tracking State, Stats, Flags & Progression

All persistent player state lives in `GameState` (`src/types/game.ts`) and initializes in `createInitialState()` (`src/engine/gameEngine.ts`).

### Core Stats & Meters
- **Identity**: `playerName`, `accountName`, `personaName`, `personaType` (`'soft' | 'goth' | 'egirl'`)
- **Schedule**: `day` (number), `timeOfDay` (`'Morning' | 'Afternoon' | 'Night' | 'Late Night'`)
- **Ledger**: `money` (Cash), `rep` (Reputation)
- **Psychological Drift**: `soft`, `slutty`, `dominant`, `bitter`
- **Core Orbiters**: `dominicPoints`, `felixPoints`, `adrianPoints`, `gomezPoints` and step trackers (`dominicStep`, `felixStep`, `adrianStep`, `gomezStep`)
- **Feminization Progression**:
  - `femStage` (`0`–`4`, labels in `STAGE_NAMES` in `gameEngine.ts`)
  - `voiceLadder` (`0`–`4`, labels in `VOICE_LABELS`) & `voiceProgress` (`0`–`100`)
  - `bodyFemininity` (`0`–`100`)
  - `visualLadder` (`0`–`4`, labels in `VISUAL_LABELS`)
  - `transitionProgress` (auto-calculated in `calculateTransitionProgress` from the above stats)
- **Unlocks & Wardrobe**:
  - `discoveredRegulars`: `{ dominic, felix, adrian, gomez }`
  - `unlockedVoiceTraining`, `unlockedWorkout`, `unlockedMakeup`
  - `unlockedSkins`: `string[]`, `equippedSkin`: `string | null`

### Using Flags (`s.flags`)
`GameFlags` supports arbitrary boolean keys (`[key: string]: boolean`). You can set and read a new flag anywhere in `sceneGraph.ts`:
```ts
// Setting a flag in a choice action:
action: (s) => { s.flags.boughtChoker = true; }

// Checking it in a choice condition or scene text:
condition: (s) => Boolean(s.flags.boughtChoker)
```
If you want the flag initialized cleanly on new games, also add it to `GameFlags` in `src/types/game.ts` and `createInitialState()` in `src/engine/gameEngine.ts`.

---

## 7. Adding Images & Visual Assets (`public/images/` & `src/data/assets.ts`)

### Step 1: Place Your Image Files
Put image files inside `public/images/` organized by category:

```text
public/
└── images/
    ├── backgrounds/
    │   ├── car_rain_dashboard.png
    │   └── discord_night_ambient.png
    ├── portraits/
    │   ├── dominic_avatar.png
    │   └── player/
    │       ├── player_boy_base.png
    │       └── goth_stage1.png
    ├── items/
    │   └── plushie_cat.png
    ├── setups/
    │   └── desk_night_glow.png
    └── feminization/
        └── voice_pitch_graph.png
```

> **Path Note:** Because `vite.config.ts` uses `base: '/tytycfb/'` for GitHub Pages deployment, always write asset paths **without a leading slash** (e.g., `"images/backgrounds/my_scene.png"`, **not** `"/images/..."`) so they resolve properly both locally and when hosted.

### Step 2: Register the Asset in `src/data/assets.ts`
Add an entry to `ASSET_MANIFEST`:

```ts
"bg_coffee_shop": {
  path: "images/backgrounds/coffee_shop.png",
  category: "backgrounds", // 'backgrounds' | 'portraits' | 'items' | 'setups' | 'feminization'
  desc: "Warm indie cafe corner table with two iced lattes and rain against the window."
},
```

### Step 3: Reference It in a Scene (or Fallback Automatically)
Set `image: 'bg_coffee_shop'` on any `Scene` in `sceneGraph.ts`.
- If the image file exists at `public/images/backgrounds/coffee_shop.png`, it renders inside the scene frame.
- If the image file has **not been created yet**, the viewport automatically displays a stylized placeholder card showing the expected path, category, and `desc` text—allowing writers to draft and playtest scenes before final art is ready!

### Player Portraits
`getPortraitInfo(state)` in `src/engine/gameEngine.ts` automatically selects the HUD sidebar portrait based on `femStage`, `visualLadder`, and `personaType`:
- `femStage === 0` → `portrait_player_boy`
- `femStage >= 1 && visualLadder >= 2` → `portrait_fem_mask`
- `femStage >= 1 && visualLadder < 2` → `portrait_fem_goth`, `portrait_fem_egirl`, or `portrait_fem_soft`

---

## 8. Adding Operator Skins (`src/data/skins.ts`)

Operator skins can be bought in the Boutique (`scene_skins_shop`), randomly gifted by admirables/regulars during gaming & Discord events, and equipped before matchmaking (`scene_play_games_loadout`) to grant **+1 stat boost per match**.

### Step 1: Add the Skin to `src/data/skins.ts`
Add a new entry to `GAME_SKINS`:

```ts
skin_cute_maid: {
  id: 'skin_cute_maid',
  name: 'Frilly Café Maid Outfit',
  category: 'cute',      // 'cute' | 'lewd' | 'goth'
  statBoost: 'soft',     // 'soft' (for cute) | 'slutty' (for lewd) | 'dominant' (for goth)
  cost: 55,
  icon: '🎀',
  description: 'Lace apron tactical set with heart-shaped charm pins. (+1 Soft when equipped in matches)'
},
```

**Category & Stat Boost Mapping:**
- `category: 'cute'` → `statBoost: 'soft'` (+1 Soft)
- `category: 'lewd'` → `statBoost: 'slutty'` (+1 Validation / Slutty)
- `category: 'goth'` → `statBoost: 'dominant'` (+1 Dominance)

### Step 2: Add Shop & Loadout Choices in `src/scenes/sceneGraph.ts`
1. **Random Gifting:** Works **automatically**! Both `generateGamingEvent` and `generateDiscordEvent` read `getAllSkins()` from `skins.ts` and can randomly gift any unowned skin to the player.
2. **Purchasing in Shop (`scene_skins_shop`):** Add a buy choice using your skin's `id` and `cost`:
   ```ts
   {
     text: 'Buy Frilly Café Maid Outfit ($55)',
     hint: '-$55 Cash, 🎀 Unlock & Equip (+1 Soft)',
     condition: (s) => s.money >= 55 && !(s.unlockedSkins || []).includes('skin_cute_maid'),
     action: (s) => {
       s.money -= 55;
       if (!s.unlockedSkins) s.unlockedSkins = [];
       s.unlockedSkins.push('skin_cute_maid');
       s.equippedSkin = 'skin_cute_maid';
     },
     target: 'scene_skins_shop'
   },
   ```
3. **Equipping Before Matches (`scene_play_games_loadout`):** Add an equip-and-queue choice:
   ```ts
   {
     text: 'Equip Frilly Café Maid Outfit & Queue Match (+1 Soft)',
     hint: '🎀 Cute Skin Boost (+1 Soft)',
     condition: (s) => Boolean(s.unlockedSkins?.includes('skin_cute_maid')),
     action: (s) => {
       s.equippedSkin = 'skin_cute_maid';
     },
     target: 'action_play_games'
   },
   ```

---

## 9. Writer's Pre-Publish Checklist

Before pushing new scenes or assets to `main` (which triggers `.github/workflows/main.yml` to deploy to GitHub Pages):

1. **Check Scene Targets:** Ensure every `choice.target` matches an existing scene key in `SCENE_GRAPH`.
2. **Run Tests:** Run `npx tsx --test src/engine/engine.test.ts` to verify all scenes render valid HTML strings and event generators work cleanly.
3. **Type-Check & Build:** Run `npm run lint` and `npm run build` to confirm there are no TypeScript or syntax errors (like unescaped backticks `` ` `` or `${...}` inside template strings).
4. **Verify Both Themes:** Toggle **☀️ Light / 🌙 Dark** in the top-right bar while viewing your new scenes to confirm all text, chat names, and custom tags remain legible.
