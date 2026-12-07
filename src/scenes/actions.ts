// scenes/actions.ts — play games, text discord, message regulars, training actions
import { GameState } from '../types/game';
import { advanceTimeOfDay } from '../engine/gameEngine';
import { generateGamingEvent, generateDiscordEvent } from '../engine/gameEvents';
import { GAME_SKINS, getSkinById } from '../data/skins';

export const scenes = {
  action_play_games: {
    id: 'action_play_games',
    image: 'bg_discord_night',
    onEnter: (s: GameState) => {
      const event = generateGamingEvent(s);
      s.lastGameEvent = event;
      s.rep += event.repGained;
      if (event.moneyGained) {
        s.money += event.moneyGained;
      }
      if (event.skinStatBoost) {
        s[event.skinStatBoost.stat] += event.skinStatBoost.amount;
      }
      if (event.giftedSkinId) {
        if (!s.unlockedSkins) s.unlockedSkins = [];
        if (!s.unlockedSkins.includes(event.giftedSkinId)) {
          s.unlockedSkins.push(event.giftedSkinId);
          s.skins = s.unlockedSkins.length;
        }
      }
    },
    text: (s: GameState) => {
      const ev = s.lastGameEvent || generateGamingEvent(s);
      const chatHtml =
        ev.chatLogs && ev.chatLogs.length > 0
          ? `
          <div class="chat-stream">
            ${ev.chatLogs
              .map(
                (c) =>
                  `<div class="chat-line"><span class="chat-sender ${c.senderClass || 'sender-stranger'}">${c.sender}:</span> ${c.message}</div>`
              )
              .join('')}
          </div>
        `
          : '';

      const moneyTag =
        ev.moneyGained && ev.moneyGained > 0
          ? `<span class="event-reward-tag reward-money">💰 +$${ev.moneyGained} Cash</span>`
          : '';

      const skinBoostBadge = ev.skinStatBoost
        ? `<span class="event-reward-tag reward-boost">⚡ +${ev.skinStatBoost.amount} ${ev.skinStatBoost.stat === 'soft' ? 'Soft' : ev.skinStatBoost.stat === 'slutty' ? 'Validation (Slutty)' : 'Dominance'} (Skin Boost)</span>`
        : '';

      const skinGiftBanner = ev.giftedSkinId
        ? (() => {
            const gifted = getSkinById(ev.giftedSkinId);
            return `
        <div class="event-banner banner-gift">
          <span class="banner-icon">🎁</span>
          <div>
            <div class="banner-title">New Skin Gifted: ${gifted ? gifted.name : 'Cosmetic Skin'}!</div>
            <div class="banner-desc">${gifted?.icon} An admirer bought you the <strong>${gifted?.name}</strong>! It has been added to your collection. You can equip it before matches!</div>
          </div>
        </div>
      `;
          })()
        : '';

      return `
        ${skinGiftBanner}
        <h3 class="scene-heading">${ev.title}</h3>
        <p>${ev.narrative}</p>
        ${chatHtml}
        <div class="event-rewards-box">
          <span class="event-reward-tag reward-rep">✨ +${ev.repGained} Reputation</span>
          ${moneyTag}
          ${skinBoostBadge}
        </div>
        <p class="internal-thought" style="margin-top: 1rem;">Being recognized as a girl in the lobby feels effortless and thrilling. The validation feeds something deep inside you.</p>
      `;
    },
    choices: [
      {
        text: 'Wrap up the gaming session.',
        hint: 'Return to Hub',
        action: (s) => {
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      }
    ]
  },
  action_text_discord: {
    id: 'action_text_discord',
    image: 'bg_discord_night',
    onEnter: (s: GameState) => {
      const event = generateDiscordEvent(s);
      s.lastDiscordEvent = event;
      s.rep += event.repGained;
      s.money += event.moneyGained;
      if (event.newDiscovery) {
        if (!s.discoveredRegulars) {
          s.discoveredRegulars = { dominic: false, felix: false, adrian: false, gomez: true };
        }
        s.discoveredRegulars[event.newDiscovery] = true;
      }
      if (event.unlocksVoiceTraining) {
        s.unlockedVoiceTraining = true;
      }
      if (event.unlocksWorkout) {
        s.unlockedWorkout = true;
      }
      if (event.giftedSkinId) {
        if (!s.unlockedSkins) s.unlockedSkins = [];
        if (!s.unlockedSkins.includes(event.giftedSkinId)) {
          s.unlockedSkins.push(event.giftedSkinId);
          s.skins = s.unlockedSkins.length;
        }
      }
    },
    text: (s: GameState) => {
      const ev = s.lastDiscordEvent || generateDiscordEvent(s);
      const chatHtml =
        ev.chatLogs && ev.chatLogs.length > 0
          ? `
          <div class="chat-stream">
            ${ev.chatLogs
              .map(
                (c) =>
                  `<div class="chat-line"><span class="chat-sender ${c.senderClass || 'sender-stranger'}">${c.sender}:</span> ${c.message}</div>`
              )
              .join('')}
          </div>
        `
          : '';

      const discoveryBanner = ev.newDiscovery
        ? `
        <div class="event-banner banner-discovery">
          <span class="banner-icon">🔓</span>
          <div>
            <div class="banner-title">New Regular Discovered: ${ev.newDiscovery.toUpperCase()}!</div>
            <div class="banner-desc">You have caught ${ev.newDiscovery === 'dominic' ? 'Dominic' : ev.newDiscovery === 'felix' ? 'Felix' : 'Adrian'}'s attention! Private messaging with him is now unlocked under 'Message Regulars'.</div>
          </div>
        </div>
      `
        : '';

      const voiceBanner = ev.unlocksVoiceTraining
        ? `
        <div class="event-banner banner-voice">
          <span class="banner-icon">🎙️</span>
          <div>
            <div class="banner-title">Activity Unlocked: Voice Training!</div>
            <div class="banner-desc">Someone in the server is begging to hear your voice! You can now access 'Voice Training' from your desk hub to elevate your pitch and resonance.</div>
          </div>
        </div>
      `
        : '';

      const workoutBanner = ev.unlocksWorkout
        ? `
        <div class="event-banner banner-workout">
          <span class="banner-icon">👗</span>
          <div>
            <div class="banner-title">Activity Unlocked: Working Out!</div>
            <div class="banner-desc">Someone offered to buy you feminine clothes! You can now access 'Work Out' from your desk hub to cinch your waist and build feminine curves.</div>
          </div>
        </div>
      `
        : '';

      const skinGiftBanner = ev.giftedSkinId
        ? (() => {
            const gifted = getSkinById(ev.giftedSkinId);
            return `
        <div class="event-banner banner-gift">
          <span class="banner-icon">🎁</span>
          <div>
            <div class="banner-title">New Skin Gifted: ${gifted ? gifted.name : 'Cosmetic Skin'}!</div>
            <div class="banner-desc">${gifted?.icon} A generous regular gifted you the <strong>${gifted?.name}</strong>! It has been added to your collection!</div>
          </div>
        </div>
      `;
          })()
        : '';

      return `
        ${discoveryBanner}
        ${voiceBanner}
        ${workoutBanner}
        ${skinGiftBanner}
        <h3 class="scene-heading">${ev.title}</h3>
        <p>${ev.narrative}</p>
        ${chatHtml}
        <div class="event-rewards-box">
          <span class="event-reward-tag reward-rep">✨ +${ev.repGained} Reputation</span>
          <span class="event-reward-tag reward-money">💰 +$${ev.moneyGained} Cash</span>
        </div>
        <p class="internal-thought" style="margin-top: 1rem;">Every hour you spend here makes your real life feel further and further away. The tributes keep rolling in.</p>
      `;
    },
    choices: [
      {
        text: 'Return to your desk.',
        hint: 'Return to Hub',
        action: (s) => {
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      }
    ]
  },
  action_message_regulars: {
    id: 'action_message_regulars',
    image: 'item_desk_glow',
    text: (s: GameState) => {
      const disc = s.discoveredRegulars || { dominic: false, felix: false, adrian: false, gomez: true };
      const hasAnyOrbiter = disc.dominic || disc.felix || disc.adrian;

      return `
        <p>Who do you want to reach out to privately tonight?</p>
        <p>Each of the four men has distinct needs, dynamic route thresholds, and special interactions that advance your feminization.</p>
        <div class="orbiters-status-box">
          <div class="orbiters-header">Orbiter Direct Line Status</div>
          <div class="orbiters-list">
            <div class="orbiter-row">
              <span class="orbiter-name orbiter-dominic">Dominic (Executive Sugar Daddy):</span>
              <span class="orbiter-status ${disc.dominic ? 'status-unlocked' : 'status-locked'}">${disc.dominic ? '✅ Discovered & Available' : '🔒 Locked (Discover via Discord texting)'}</span>
            </div>
            <div class="orbiter-row">
              <span class="orbiter-name orbiter-felix">Felix (Submissive Chastity Pet):</span>
              <span class="orbiter-status ${disc.felix ? 'status-unlocked' : 'status-locked'}">${disc.felix ? '✅ Discovered & Available' : '🔒 Locked (Discover via Discord texting)'}</span>
            </div>
            <div class="orbiter-row">
              <span class="orbiter-name orbiter-adrian">Adrian (Wholesome Indie Dev):</span>
              <span class="orbiter-status ${disc.adrian ? 'status-unlocked' : 'status-locked'}">${disc.adrian ? '✅ Discovered & Available' : '🔒 Locked (Discover via Discord texting)'}</span>
            </div>
            <div class="orbiter-row">
              <span class="orbiter-name orbiter-gomez">Gomez (The Architect / Strategy):</span>
              <span class="orbiter-status status-unlocked">✅ Active Mentor</span>
            </div>
          </div>
        </div>
        ${!hasAnyOrbiter ? '<p class="internal-thought">None of the core orbiters have reached out in private DMs yet. Keep testing the waters and texting in public Discord servers to catch their eye!</p>' : ''}
      `;
    },
    choices: [
      {
        text: 'Dominic (Sugar Daddy / High-End Authority)',
        hint: 'Sugar Daddy Route',
        condition: (s) => s.discoveredRegulars?.dominic === true,
        target: 'event_dominic'
      },
      {
        text: 'Felix (Submissive Findom / Chastity)',
        hint: 'Findom & Submissive Route',
        condition: (s) => s.discoveredRegulars?.felix === true,
        target: 'event_felix'
      },
      {
        text: 'Adrian (Emotional Romance / Wholesome)',
        hint: 'Wholesome Romance Route',
        condition: (s) => s.discoveredRegulars?.adrian === true,
        target: 'event_adrian'
      },
      {
        text: 'Gomez (The Architect / Coaching & Strategy)',
        hint: 'Strategy Review',
        condition: (s) => s.discoveredRegulars?.gomez === true,
        target: 'event_gomez'
      },
      {
        text: 'Back to activities.',
        target: 'scene_daily_loop'
      }
    ]
  },
  action_voice_training: {
    id: 'action_voice_training',
    image: 'item_pitch_graph',
    text: (s: GameState) => `
      <p>You pull up the vocal spectrum analyzer on your monitor.</p>
      <p>Target pitch: <strong>210 Hz to 240 Hz</strong>. Gomez left exercise files: vocal sirens, panting drills to raise the larynx, softening plosive consonants, and breathy resonance practice.</p>
      <p>Current Voice Progress: <strong>${s.voiceProgress}%</strong> (Ladder Level: ${s.voiceLadder})</p>
      <p class="internal-thought">You take a sip of warm water, press your fingers to your throat to feel the larynx elevate, and begin your vocal drills.</p>
    `,
    choices: [
      {
        text: 'Practice breathy pitch drills for forty minutes.',
        hint: '+15 Voice Progress, +1 Soft',
        action: (s) => {
          s.voiceProgress += 15;
          s.soft += 1;
          if (s.voiceProgress >= 25 && s.voiceLadder < 2) s.voiceLadder = 2;
          if (s.voiceProgress >= 60 && s.voiceLadder < 3) s.voiceLadder = 3;
          if (s.voiceProgress >= 90 && s.voiceLadder < 4) s.voiceLadder = 4;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'action_voice_training_result'
      }
    ]
  },
  action_voice_training_result: {
    id: 'action_voice_training_result',
    image: 'item_pitch_graph',
    text: (s: GameState) => `
      <p>You speak test sentences into the mic, listening to your headphones.</p>
      <p><em>“thank you for spoiling me today… goodnight~”</em></p>
      <p>Your voice is settling into a natural, breathy feminine lilt. It takes less conscious effort now; the larynx stays elevated on its own for minutes at a time.</p>
      <p>Voice Progress is now at <strong>${s.voiceProgress}%</strong> (Ladder Level: ${s.voiceLadder}).</p>
    `,
    choices: [{ text: 'Return to your desk.', target: 'scene_daily_loop' }]
  },
  action_workout: {
    id: 'action_workout',
    image: 'item_workout_mat',
    text: (s: GameState) => {
      let thresholdStatus = '';
      if (s.bodyFemininity < 25) {
        thresholdStatus =
          'Your silhouette is still noticeably male—broad shoulders, narrow hips, flat glutes. You need more lower-body mass to pull off tight clothes.';
      } else if (s.bodyFemininity < 55) {
        thresholdStatus =
          'Your waist is narrowing and your thighs are softer. You look convincing in oversized knit sweaters and high-waisted thigh-highs.';
      } else if (s.bodyFemininity < 80) {
        thresholdStatus =
          'Significant curve development. Your hip-to-waist ratio is noticeably feminine. You can convincingly wear pleated skirts, chokers, and waist cinchers without suspicion.';
      } else {
        thresholdStatus =
          'Stunning feminine physique: slender soft waist, full curved hips and thighs, delicate collarbones. You look completely natural in lingerie and bodycon dresses.';
      }

      return `
        <p>You roll out the yoga mat on your bedroom floor.</p>
        <p>Gomez’s physical conditioning guide is open on your phone: resistance band glute bridges, donkey kicks, high-rep squats, stomach vacuums for a tapered waist, and posture alignment.</p>
        <p><strong>Current Body Femininity:</strong> ${s.bodyFemininity} / 100</p>
        <p style="padding-left:1rem; color:var(--accent-soft);">${thresholdStatus}</p>
      `;
    },
    choices: [
      {
        text: 'Complete the targeted waist-cinching and glute workout.',
        hint: '+12 Body Femininity, +1 Slutty',
        action: (s) => {
          s.bodyFemininity = Math.min(100, s.bodyFemininity + 12);
          s.slutty += 1;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'action_workout_result'
      }
    ]
  },
  action_workout_result: {
    id: 'action_workout_result',
    image: 'item_workout_mat',
    text: () => `
      <p>You wipe the sweat from your forehead, panting on the mat.</p>
      <p>Your thighs and glutes burn with tight, satisfying soreness. You stand up in front of the full-length mirror and run your hands over your waist.</p>
      <p class="internal-thought">The muscles along your hips are shaping differently. The stomach vacuums are pulling your core inward. Staring at your reflection, the masculine frame is slowly melting away.</p>
    `,
    choices: [{ text: 'Return to your desk.', target: 'scene_daily_loop' }]
  },
  action_makeup: {
    id: 'action_makeup',
    image: 'portrait_fem_mask',
    text: (s: GameState) => `
      <p>You sit in front of the illuminated vanity mirror with your makeup palette, fine brushes, and setting spray.</p>
      <p>Carefully blending cream contour along your jawline softens the masculine bone structure, while a precise sweep of winged eyeliner and tinted lip gloss transforms your reflection.</p>
      <p class="internal-thought">Staring into the glass, the stranger looking back at you is undeniably captivating. You're preparing for the day when hiding behind cropped angles is no longer enough.</p>
    `,
    choices: [
      {
        text: 'Complete facial contouring and makeup application.',
        hint: '+1 Visual Disguise, +2 Validation',
        action: (s) => {
          s.visualLadder = Math.max(s.visualLadder, 3);
          s.slutty += 2;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'action_makeup_result'
      }
    ]
  },
  action_makeup_result: {
    id: 'action_makeup_result',
    image: 'portrait_fem_mask',
    text: () => `
      <p>You set down the blending sponge and admire the finish in the mirror's warm ring light.</p>
      <p>The dark circles are concealed, cheekbones highlighted, and your lips shine with subtle gloss. The hard planes are softened. The mouth looks like it belongs to someone who expects to be paid attention to. For a few seconds the reflection is almost convincing enough to believe.</p>
      <p class="internal-thought">You tilt your head, testing the new angles under the ring light. The jaw is softer. The eyes are heavier. For a moment you almost forget the person underneath. That is the point.</p>
    `,
    choices: [{ text: 'Return to your desk.', target: 'scene_daily_loop' }]
  },
};
