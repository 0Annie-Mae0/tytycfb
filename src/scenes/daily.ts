// scenes/daily.ts — daily loop hub, skins shop, loadout, sleep
import { GameState } from '../types/game';
import { advanceTimeOfDay } from '../engine/gameEngine';
import { generateGamingEvent, generateDiscordEvent } from '../engine/gameEvents';
import { GAME_SKINS, getSkinById } from '../data/skins';

export const scenes = {
  scene_daily_loop: {
    id: 'scene_daily_loop',
    image: 'item_desk_glow',
    text: (s: GameState) => `
      <p><strong>Day ${s.day} — ${s.timeOfDay}</strong></p>
      <p>You sit at your desk in your cramped room. Fairy lights hang over the monitor frame, casting soft reflections onto the walls.</p>
      <p>The screen glows with notifications, open lobbies, and the cold blue of the voice training software. The room still smells faintly of the old life. The next choice is another small step away from it.</p>
      <p class="internal-thought">${
        s.bodyFemininity >= 50
          ? 'Your waist feels leaner. Your hips sit differently in the chair. The body is starting to answer the training even when you are not looking at it.'
          : 'You still feel the old shape under the clothes — boxy, stiff, unmistakably male when you catch yourself in the dark monitor glass.'
      }</p>
    `,
    choices: [
      {
        text: 'Play Games (Random Lobby Events)',
        hint: '+15-20 Rep, Advances Time',
        condition: (s) => !s.unlockedSkins || s.unlockedSkins.length === 0,
        target: 'action_play_games'
      },
      {
        text: 'Play Games (Select Operator Skin & Queue)',
        hint: '+15-20 Rep, Stat Boost from Equipped Skin, Advances Time',
        condition: (s) => Boolean(s.unlockedSkins && s.unlockedSkins.length > 0),
        target: 'scene_play_games_loadout'
      },
      {
        text: 'Operator Wardrobe & Skins Shop (Browse Cute, Lewd, or Goth Sets)',
        hint: 'Wardrobe & Match Boosts',
        target: 'scene_skins_shop'
      },
      {
        text: 'Text in Discord Servers (Random Community Events)',
        hint: '+1-5 Rep, +$5-10 Money, Advances Time',
        target: 'action_text_discord'
      },
      {
        text: 'Message Regulars (Deepen bond with Dominic, Felix, Adrian, or Gomez)',
        hint: 'Special Character Events',
        target: 'action_message_regulars'
      },
      {
        text: 'Voice Training (Increases Feminine Pitch & Ladder)',
        hint: 'Voice Feminization Progress',
        condition: (s) => s.unlockedVoiceTraining === true,
        target: 'action_voice_training'
      },
      {
        text: 'Work Out (Feminine Routine - Builds Waist, Thighs & Curves)',
        hint: 'Body Femininity Progress',
        condition: (s) => s.unlockedWorkout === true,
        target: 'action_workout'
      },
      {
        text: 'Apply Make-up (Contouring & Facial Feminization)',
        hint: 'Face Reveal Prep',
        condition: (s) => s.unlockedMakeup === true,
        target: 'action_makeup'
      },
      {
        text: 'End the day and go to sleep.',
        hint: 'Advance to Next Day',
        target: 'scene_sleep_transition'
      }
    ]
  },
  scene_play_games_loadout: {
    id: 'scene_play_games_loadout',
    image: 'bg_discord_night',
    text: (s: GameState) => {
      const activeSkin = s.equippedSkin ? getSkinById(s.equippedSkin) : null;
      const equippedText = activeSkin
        ? `<div class="loadout-active-card">
             <strong class="loadout-active-label">Currently Equipped:</strong> ${activeSkin.icon} <span class="loadout-active-name">${activeSkin.name}</span>
             <div class="loadout-active-boost">Active Match Boost: <strong class="loadout-boost-val">+1 ${activeSkin.statBoost === 'soft' ? 'Soft' : activeSkin.statBoost === 'slutty' ? 'Validation (Slutty)' : 'Dominance'}</strong> per match.</div>
           </div>`
        : `<div class="loadout-empty-card">
             <strong>Currently Equipped:</strong> Standard Default Operator (No stat boost)
           </div>`;

      return `
        <h3 class="scene-heading">Competitive Matchmaking: Operator Loadout</h3>
        <p>Before launching into ranked matchmaking under <strong>${s.accountName ? `@${s.accountName}` : s.personaName}</strong>, choose which cosmetic skin set you want to equip.</p>
        <p>Your aesthetic directly impacts how male lobby players react to you and drives psychological persona drift:</p>
        <ul class="loadout-category-list">
          <li><strong class="text-cute">Cute Skins:</strong> +1 Soft (Warm pastel, delicate, angel healer tropes)</li>
          <li><strong class="text-lewd">Lewd Skins:</strong> +1 Validation / Slutty (Latex, fishnets, bold flirty presence)</li>
          <li><strong class="text-goth">Goth Skins:</strong> +1 Dominance (Obsidian spikes, dark velvet, authoritative chill)</li>
        </ul>
        ${equippedText}
        <p class="internal-thought">Putting on the skins isn't just an in-game cosmetic change anymore. Every time you wear them, the archetype sinks a little deeper into how you view yourself.</p>
      `;
    },
    choices: [
      {
        text: 'Equip Pastel Blossom Maiden & Queue Match (+1 Soft)',
        hint: '🌸 Cute Skin Boost (+1 Soft)',
        condition: (s) => Boolean(s.unlockedSkins?.includes('skin_cute_pastel')),
        action: (s) => {
          s.equippedSkin = 'skin_cute_pastel';
        },
        target: 'action_play_games'
      },
      {
        text: 'Equip Sugar Bunny Ribbon Set & Queue Match (+1 Soft)',
        hint: '🐰 Cute Skin Boost (+1 Soft)',
        condition: (s) => Boolean(s.unlockedSkins?.includes('skin_cute_bunny')),
        action: (s) => {
          s.equippedSkin = 'skin_cute_bunny';
        },
        target: 'action_play_games'
      },
      {
        text: 'Equip Cyber Succubus Bodysuit & Queue Match (+1 Slutty)',
        hint: '💋 Lewd Skin Boost (+1 Slutty)',
        condition: (s) => Boolean(s.unlockedSkins?.includes('skin_lewd_latex')),
        action: (s) => {
          s.equippedSkin = 'skin_lewd_latex';
        },
        target: 'action_play_games'
      },
      {
        text: 'Equip Midnight Vixen Lace & Fishnets & Queue Match (+1 Slutty)',
        hint: '🔥 Lewd Skin Boost (+1 Slutty)',
        condition: (s) => Boolean(s.unlockedSkins?.includes('skin_lewd_fishnet')),
        action: (s) => {
          s.equippedSkin = 'skin_lewd_fishnet';
        },
        target: 'action_play_games'
      },
      {
        text: 'Equip Abyssal Empress Spiked Armor & Queue Match (+1 Dominance)',
        hint: '🖤 Goth Skin Boost (+1 Dominance)',
        condition: (s) => Boolean(s.unlockedSkins?.includes('skin_goth_empress')),
        action: (s) => {
          s.equippedSkin = 'skin_goth_empress';
        },
        target: 'action_play_games'
      },
      {
        text: 'Equip Blood Countess Velvet Robes & Queue Match (+1 Dominance)',
        hint: '🍷 Goth Skin Boost (+1 Dominance)',
        condition: (s) => Boolean(s.unlockedSkins?.includes('skin_goth_vampire')),
        action: (s) => {
          s.equippedSkin = 'skin_goth_vampire';
        },
        target: 'action_play_games'
      },
      {
        text: 'Queue Match with Currently Equipped Skin',
        hint: 'Launch Match with Active Skin',
        condition: (s) => Boolean(s.equippedSkin),
        target: 'action_play_games'
      },
      {
        text: 'Queue Match with Standard Default Operator (No Skin)',
        hint: 'No Stat Boost',
        action: (s) => {
          s.equippedSkin = null;
        },
        target: 'action_play_games'
      },
      {
        text: 'Return to Desk Hub without queuing.',
        target: 'scene_daily_loop'
      }
    ]
  },
  scene_skins_shop: {
    id: 'scene_skins_shop',
    image: 'item_desk_glow',
    text: (s: GameState) => {
      const owned = s.unlockedSkins || [];
      const balance = s.money;
      return `
        <h3 class="scene-heading">Operator Wardrobe & Cosmetics Boutique</h3>
        <p>The premium in-game store displays high-end operator skin sets. You can spend cash earned from tributes and streaming to unlock new looks that provide stat boosts when playing games.</p>
        <p class="shop-balance-bar">Available Bank Balance: <strong class="shop-balance-money">$${balance}</strong> | Owned Skins: <strong class="shop-balance-owned">${owned.length}</strong></p>
        <div class="shop-skins-grid">
          ${Object.values(GAME_SKINS).map(skin => {
            const isOwned = owned.includes(skin.id);
            const isEquipped = s.equippedSkin === skin.id;
            return `
              <div class="shop-skin-card ${isEquipped ? 'is-equipped' : ''}">
                <div class="shop-skin-header">
                  <span class="shop-skin-name">${skin.icon} ${skin.name}</span>
                  <span class="shop-skin-tag ${isEquipped ? 'tag-equipped' : isOwned ? 'tag-owned' : 'tag-price'}">
                    ${isEquipped ? 'EQUIPPED' : isOwned ? 'OWNED' : `$${skin.cost}`}
                  </span>
                </div>
                <div class="shop-skin-desc">${skin.description}</div>
                <div class="shop-skin-boost">Boost: +1 ${skin.statBoost === 'soft' ? 'Soft' : skin.statBoost === 'slutty' ? 'Validation (Slutty)' : 'Dominance'}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    },
    choices: [
      {
        text: 'Buy Pastel Blossom Maiden ($45)',
        hint: '-$45 Cash, 🌸 Unlock & Equip (+1 Soft)',
        condition: (s) => s.money >= 45 && !(s.unlockedSkins || []).includes('skin_cute_pastel'),
        action: (s) => {
          s.money -= 45;
          if (!s.unlockedSkins) s.unlockedSkins = [];
          s.unlockedSkins.push('skin_cute_pastel');
          s.equippedSkin = 'skin_cute_pastel';
        },
        target: 'scene_skins_shop'
      },
      {
        text: 'Buy Sugar Bunny Ribbon Set ($60)',
        hint: '-$60 Cash, 🐰 Unlock & Equip (+1 Soft)',
        condition: (s) => s.money >= 60 && !(s.unlockedSkins || []).includes('skin_cute_bunny'),
        action: (s) => {
          s.money -= 60;
          if (!s.unlockedSkins) s.unlockedSkins = [];
          s.unlockedSkins.push('skin_cute_bunny');
          s.equippedSkin = 'skin_cute_bunny';
        },
        target: 'scene_skins_shop'
      },
      {
        text: 'Buy Cyber Succubus Bodysuit ($50)',
        hint: '-$50 Cash, 💋 Unlock & Equip (+1 Slutty)',
        condition: (s) => s.money >= 50 && !(s.unlockedSkins || []).includes('skin_lewd_latex'),
        action: (s) => {
          s.money -= 50;
          if (!s.unlockedSkins) s.unlockedSkins = [];
          s.unlockedSkins.push('skin_lewd_latex');
          s.equippedSkin = 'skin_lewd_latex';
        },
        target: 'scene_skins_shop'
      },
      {
        text: 'Buy Midnight Vixen Lace & Fishnets ($65)',
        hint: '-$65 Cash, 🔥 Unlock & Equip (+1 Slutty)',
        condition: (s) => s.money >= 65 && !(s.unlockedSkins || []).includes('skin_lewd_fishnet'),
        action: (s) => {
          s.money -= 65;
          if (!s.unlockedSkins) s.unlockedSkins = [];
          s.unlockedSkins.push('skin_lewd_fishnet');
          s.equippedSkin = 'skin_lewd_fishnet';
        },
        target: 'scene_skins_shop'
      },
      {
        text: 'Buy Abyssal Empress Spiked Armor ($50)',
        hint: '-$50 Cash, 🖤 Unlock & Equip (+1 Dominance)',
        condition: (s) => s.money >= 50 && !(s.unlockedSkins || []).includes('skin_goth_empress'),
        action: (s) => {
          s.money -= 50;
          if (!s.unlockedSkins) s.unlockedSkins = [];
          s.unlockedSkins.push('skin_goth_empress');
          s.equippedSkin = 'skin_goth_empress';
        },
        target: 'scene_skins_shop'
      },
      {
        text: 'Buy Blood Countess Velvet Robes ($65)',
        hint: '-$65 Cash, 🍷 Unlock & Equip (+1 Dominance)',
        condition: (s) => s.money >= 65 && !(s.unlockedSkins || []).includes('skin_goth_vampire'),
        action: (s) => {
          s.money -= 65;
          if (!s.unlockedSkins) s.unlockedSkins = [];
          s.unlockedSkins.push('skin_goth_vampire');
          s.equippedSkin = 'skin_goth_vampire';
        },
        target: 'scene_skins_shop'
      },
      {
        text: 'Return to Desk Hub',
        target: 'scene_daily_loop'
      }
    ]
  },
  scene_sleep_transition: {
    id: 'scene_sleep_transition',
    image: 'bg_stage2_feminized',
    text: (s: GameState) => `
      <p>You slip into your bed under the warm violet fairy lights. The soft lavender plush cat rests against your chest.</p>
      <p>You pull the blanket up to your chin, listening to the quiet hum of your PC idling across the room.</p>
      <p class="internal-thought">Another day spent slipping deeper into ${s.personaName}'s skin. When you close your eyes, you don't dream of pizza boxes or unpaid bills. You dream of soft fabrics against skin that is no longer entirely yours, of voices calling a name that is not the one you were given, and of the quiet, addictive relief of being wanted for the performance instead of the person.</p>
    `,
    choices: [
      {
        text: 'Drift off to sleep…',
        hint: 'Advance to Next Morning',
        action: (s) => {
          s.day += 1;
          s.timeOfDay = 'Morning';
        },
        target: 'scene_daily_loop'
      }
    ]
  }
};
