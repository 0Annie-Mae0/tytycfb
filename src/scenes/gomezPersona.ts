// scenes/gomezPersona.ts — Gomez DM, persona selection, early practice, act 2 start
import { GameState } from '../types/game';
import { advanceTimeOfDay } from '../engine/gameEngine';

export const scenes = {
  scene_gomez_dm: {
    id: 'scene_gomez_dm',
    image: 'portrait_gomez',
    text: () => `
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> you’re really bad at this lol</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> real account, types like a dude, no pics, no effort</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> you’re not gonna make a dollar like that</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> so what’s the move?</div>
      </div>
      <p class="internal-thought">His avatar is a sharp neon mask with developer badges. He isn't roasting you—he's watching you like a coach watching an amateur fail basic drills.</p>
    `,
    choices: [
      {
        text: 'Get defensive: “The fuck is your problem? I was just testing something.”',
        hint: '+1 Bitter, +1 Dominant',
        action: (s) => {
          s.bitter += 1;
          s.dominant += 1;
        },
        target: 'scene_defensive'
      },
      {
        text: 'Try to maintain character: “omg stoppp I’m literally a girl 🥺”',
        hint: '+1 Validation (Slutty)',
        action: (s) => {
          s.slutty += 1;
        },
        target: 'scene_maintain_act'
      },
      {
        text: 'Own up: “Yeah… I’m a guy. First time trying. I know it was bad.”',
        hint: '+1 Soft',
        action: (s) => {
          s.soft += 1;
        },
        target: 'scene_own_up'
      }
    ]
  },
  scene_defensive: {
    id: 'scene_defensive',
    image: 'portrait_gomez',
    text: () => `
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-player">You:</span> the fuck is your problem? I was just testing something</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> sure you were. testing how fast you could get ratioed</div>
        <div class="chat-line"><span class="chat-sender sender-player">You:</span> whatever. I don’t need a lecture</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> didn’t say you did. just said you’re bad at it</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> look, you clearly want the money or you wouldn’t have tried. I can show you how to not embarrass yourself next time. or you can keep getting clowned. up to you</div>
      </div>
    `,
    choices: [{ text: '…Fine. Show me.', target: 'scene_accept_help' }]
  },
  scene_maintain_act: {
    id: 'scene_maintain_act',
    image: 'portrait_gomez',
    text: () => `
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-player">You:</span> omg stoppp I’m literally a girl 🥺 I just made this account</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> with a four-year-old account and a profile picture of a guy in a hoodie?</div>
        <div class="chat-line"><span class="chat-sender sender-player">You:</span> that was my brother’s…</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> lol. you’re cute when you try. but you’re still terrible</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> if you actually want to learn how to not suck at this, I can show you. last chance</div>
      </div>
    `,
    choices: [{ text: 'Okay… teach me.', target: 'scene_accept_help' }]
  },
  scene_own_up: {
    id: 'scene_own_up',
    image: 'portrait_gomez',
    text: () => `
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-player">You:</span> yeah… I’m a guy. First time trying this. I know it was bad.</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> at least you’re honest. most people double down and look even more pathetic</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> you actually want to get better at it?</div>
      </div>
    `,
    choices: [{ text: 'Yeah. I do.', target: 'scene_accept_help' }]
  },
  scene_accept_help: {
    id: 'scene_accept_help',
    image: 'portrait_gomez',
    text: () => `
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> alright. first rule: never use your real account again</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> second rule: you need a whole new identity, not just a different username</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> here. aged 2021 account, clean history, looks legit. change the password after you log in</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> now pick a persona. the type of girl you pretend to be decides what kind of guys you’ll attract. pick your lane</div>
      </div>
    `,
    choices: [
      { text: 'Dark / edgy / alt-goth (Raven): Aloof, sarcastic, melancholic.', target: 'scene_persona_goth' },
      { text: 'Soft / feminine / preppy (Lily): Dainty, sweet, oversized sweaters, shy.', target: 'scene_persona_soft' },
      { text: 'Loud / bratty / e-girl (Neko): Chaotic gamer, teasing cruelty, energetic.', target: 'scene_persona_egirl' }
    ]
  },
  scene_persona_goth: {
    id: 'scene_persona_goth',
    image: 'portrait_fem_goth',
    text: () => `
      <p><strong>Gomez:</strong> “Dark it is. Alt, goth, a little mean, a little mysterious. Guys who like that type usually have money and serious issues.”</p>
    `,
    inputs: [
      {
        id: 'acc-name',
        label: 'Account Username:',
        defaultValue: () => 'vesper_veil',
        placeholder: 'e.g. vesper_veil'
      },
      {
        id: 'per-name',
        label: 'Persona Name (What the guys call you):',
        defaultValue: () => 'Raven',
        placeholder: 'e.g. Raven'
      }
    ],
    choices: [
      {
        text: 'Lock in Goth Persona.',
        action: (s) => {
          s.personaType = 'goth';
          s.dominant += 2;
          s.femStage = 1;
        },
        target: 'scene_confirm_persona'
      }
    ]
  },
  scene_persona_soft: {
    id: 'scene_persona_soft',
    image: 'portrait_fem_soft',
    text: () => `
      <p><strong>Gomez:</strong> “Soft and sweet. Preppy, feminine, a little shy. This one pulls lonely nice guys and the ones who want a genuine girlfriend experience.”</p>
    `,
    inputs: [
      {
        id: 'acc-name',
        label: 'Account Username:',
        defaultValue: () => 'chloe_blush',
        placeholder: 'e.g. chloe_blush'
      },
      {
        id: 'per-name',
        label: 'Persona Name (What the guys call you):',
        defaultValue: () => 'Lily',
        placeholder: 'e.g. Lily'
      }
    ],
    choices: [
      {
        text: 'Lock in Soft Persona.',
        action: (s) => {
          s.personaType = 'soft';
          s.soft += 3;
          s.femStage = 1;
        },
        target: 'scene_confirm_persona'
      }
    ]
  },
  scene_persona_egirl: {
    id: 'scene_persona_egirl',
    image: 'portrait_fem_egirl',
    text: () => `
      <p><strong>Gomez:</strong> “Classic e-girl. Loud, bratty, teasing, a little slutty. This is the fastest route for milking simps if you can keep the chaos going.”</p>
    `,
    inputs: [
      {
        id: 'acc-name',
        label: 'Account Username:',
        defaultValue: () => 'mimi_bites',
        placeholder: 'e.g. mimi_bites'
      },
      {
        id: 'per-name',
        label: 'Persona Name (What the guys call you):',
        defaultValue: () => 'Neko',
        placeholder: 'e.g. Neko'
      }
    ],
    choices: [
      {
        text: 'Lock in E-Girl Persona.',
        action: (s) => {
          s.personaType = 'egirl';
          s.slutty += 2;
          s.dominant += 1;
          s.femStage = 1;
        },
        target: 'scene_confirm_persona'
      }
    ]
  },
  scene_confirm_persona: {
    id: 'scene_confirm_persona',
    image: 'bg_discord_night',
    text: (s: GameState) => `
      <p>You finish setting up the account credentials.</p>
      <p><strong>Account Handle:</strong> @${s.accountName || 'vesper_veil'}<br>
      <strong>Persona Name:</strong> ${s.personaName || 'Raven'}<br>
      <strong>Vibe:</strong> ${s.personaType.toUpperCase()}</p>
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> good. change the pfp, write a short bio matching the vibe, and don’t type a single letter that sounds like a guy</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> when you’re ready, I’ll show you where to actually begin training</div>
      </div>
    `,
    choices: [{ text: 'I’m ready.', target: 'scene_first_lesson' }]
  },
  scene_first_lesson: {
    id: 'scene_first_lesson',
    image: 'item_desk_glow',
    text: (s: GameState) => {
      let archetypeText = '';
      if (s.personaType === 'goth') {
        archetypeText =
          'The messages are lowercase, aloof, cynical, using trailing dots (...) and cold dismissive reactions that leave men starving for approval.';
      } else if (s.personaType === 'soft') {
        archetypeText =
          'The messages are gentle, full of shy pauses, blushing emojis, soft keymashes, and delicate "hehe" giggles.';
      } else {
        archetypeText =
          'The messages are chaotic, packed with slang, exclamation marks, teasing insults, and high-energy memes.';
      }

      return `
        <div class="chat-stream">
          <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> before you join real servers, you need to unlearn typing like a dude</div>
          <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> I’m sending example chat logs matching ${s.personaName}'s archetype. study them. then we practice</div>
        </div>
        <p>You read through the screenshots he sends.</p>
        <p>${archetypeText}</p>
        <p>Some of the phrasing feels foreign in your mind, but you practice typing them out silently.</p>
        <p><strong>Gomez:</strong> “Meet me in this anonymous chat room in an hour. We start live testing.”</p>
      `;
    },
    choices: [{ text: 'Start practicing.', target: 'scene_day1_practice' }]
  },
  scene_day1_practice: {
    id: 'scene_day1_practice',
    image: 'bg_discord_night',
    text: (s: GameState) => `
      <p><strong>Day 1 — Late Night</strong></p>
      <p>The anonymous room is half-full. Random usernames drifting across the feed. You log in as <strong>${s.personaName}</strong> for the first time and feel ridiculous.</p>
      <p>You type your first message carefully:</p>
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-player">${s.personaName}:</span> hey</div>
        <div class="chat-line"><span class="chat-sender sender-stranger">Stranger_42:</span> hey cutie, what you doing up?</div>
        <div class="chat-line"><span class="chat-sender sender-player">${s.personaName}:</span> just couldn’t sleep haha</div>
        <div class="chat-line"><span class="chat-sender sender-stranger">Stranger_42:</span> same. you got a discord or something?</div>
        <div class="chat-line"><span class="chat-sender sender-stranger">OtherGuy:</span> bro this is obviously a guy lmfao look at the typing</div>
      </div>
      <p>Your stomach drops. In private DMs, Gomez is already typing.</p>
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> you sounded like a dude the second you said 'haha'</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> girls who use that archetype don't type like that. try again, and stop thinking so hard</div>
      </div>
    `,
    choices: [{ text: 'Continue into Day 2.', target: 'scene_day2_practice' }]
  },
  scene_day2_practice: {
    id: 'scene_day2_practice',
    image: 'bg_discord_night',
    text: (s: GameState) => {
      const response =
        s.personaType === 'goth'
          ? 'depends if you’re interesting enough'
          : s.personaType === 'soft'
            ? 'maybe… if you’re nice hehe 🥺'
            : 'omg only if you earn it 😌';

      return `
        <p><strong>Day 2</strong></p>
        <p>You spend the afternoon rereading Gomez’s reference logs. You notice the cadence—how long girls wait before replying, how they deploy trailing periods, how they handle pushy guys.</p>
        <p>When you enter the anonymous room that night, someone flirts with you early:</p>
        <div class="chat-stream">
          <div class="chat-line"><span class="chat-sender sender-stranger">GamerGuy:</span> you sound cute. you got a face reveal or is this one of those voice-only things?</div>
        </div>
        <p>Your natural instinct is to get awkward. Instead, a response surfaces that belongs entirely to <strong>${s.personaName}</strong>:</p>
        <div class="chat-stream">
          <div class="chat-line"><span class="chat-sender sender-player">${s.personaName}:</span> ${response}</div>
        </div>
        <p>He keeps talking. For twenty minutes, no one calls you out. You answer faster, with less hesitation.</p>
        <p class="internal-thought">Later, staring at your ceiling, you notice your own thoughts taking on that exact same cadence. Just for a second. Then it fades.</p>
      `;
    },
    choices: [{ text: 'Continue into Day 3.', target: 'scene_day3_practice' }]
  },
  scene_day3_practice: {
    id: 'scene_day3_practice',
    image: 'bg_discord_night',
    text: (s: GameState) => {
      const response =
        s.personaType === 'goth'
          ? 'then stop talking to me'
          : s.personaType === 'soft'
            ? 'aww that’s kinda mean :/'
            : 'cry about it then 💕';

      return `
        <p><strong>Day 3</strong></p>
        <p>By the third night, the nervousness has turned into a quiet hum.</p>
        <p>You join the room and chat effortlessly with a lonely guy talking about his dead-end job. When another user jumps in with <em>'idk this feels off'</em>, you shut him down instantly:</p>
        <div class="chat-stream">
          <div class="chat-line"><span class="chat-sender sender-player">${s.personaName}:</span> ${response}</div>
        </div>
        <p>The skeptic goes silent. The first guy keeps messaging you like nothing happened.</p>
        <div class="chat-stream">
          <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> that was clean. you didn’t break character once</div>
          <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> tomorrow we start for real</div>
        </div>
      `;
    },
    choices: [{ text: 'I’m ready.', target: 'scene_first_hunt' }]
  },
  scene_first_hunt: {
    id: 'scene_first_hunt',
    image: 'bg_discord_night',
    text: (s: GameState) => `
      <p><strong>Gomez:</strong> “I’m dropping you three server links. Mid-sized, active at night, places where lonely guys actually talk.”</p>
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> rule for now: DO NOT SELL ANYTHING</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> no sleep calls, no CashApp, no links. just exist. get people used to seeing ${s.personaName} around. reputation comes first</div>
      </div>
      <p>You join the primary server: <em>The Neon Lounge</em>. Main chat is scrolling with people sharing memes and complaining about work.</p>
    `,
    choices: [
      {
        text: 'Post your first greeting into general chat.',
        action: (s) => {
          s.rep = 0;
        },
        target: 'scene_early_chatting'
      }
    ]
  },
  scene_early_chatting: {
    id: 'scene_early_chatting',
    image: 'bg_discord_night',
    text: (s: GameState) => `
      <p>The first few exchanges are careful. A guy named Marcus starts talking with you more than the others.</p>
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-stranger">Marcus:</span> you’re new here right?</div>
        <div class="chat-line"><span class="chat-sender sender-player">${s.personaName}:</span> yeah… just joined tonight</div>
        <div class="chat-line"><span class="chat-sender sender-stranger">Marcus:</span> cool. you seem nice. most people here are either silent or weird as hell</div>
        <div class="chat-line"><span class="chat-sender sender-stranger">Marcus:</span> ngl you have a really nice energy. it’s easy to talk to you</div>
      </div>
      <p class="internal-thought">Something warm and unfamiliar settles in your chest. You like that he said it. You like that he’s trying to keep the conversation alive with this girl who only exists on your screen.</p>
      <p>In DMs, Gomez monitors your progress: <em>'good. reputation is just small positive interactions stacked on top of each other.'</em></p>
    `,
    choices: [
      {
        text: 'Log off at 4:00 AM, feeling the attention hum under your skin.',
        hint: '+1 Rep',
        action: (s) => {
          s.rep += 1;
        },
        target: 'scene_next_night'
      }
    ]
  },
  scene_next_night: {
    id: 'scene_next_night',
    image: 'bg_discord_night',
    text: (s: GameState) => `
      <p>The next night is remarkably easier.</p>
      <p>People recognize the avatar. A couple of users type <em>'oh hey ${s.personaName}, you're back'</em>. Marcus DMs you asking about your day. Another user reacts with hearts to everything you post.</p>
      <p>You’re still not selling anything. Just being present.</p>
      <p class="internal-thought">You like when they get nervous. You like deciding how much attention they get. It feels better than it should.</p>
      <p>You catch yourself smiling at a flirtatious ping before you remember to stop.</p>
    `,
    choices: [
      {
        text: 'Keep building reputation over the next few days.',
        hint: '+2 Rep',
        action: (s) => {
          s.rep += 2;
          s.day = 5;
        },
        target: 'scene_building_days'
      }
    ]
  },
  scene_building_days: {
    id: 'scene_building_days',
    image: 'item_desk_glow',
    text: (s: GameState) => {
      let wallpaperDesc = '';
      if (s.personaType === 'goth') {
        wallpaperDesc = 'A moody, rainy cityscape with deep charcoal tones and custom dark icons.';
      } else if (s.personaType === 'soft') {
        wallpaperDesc = 'Pastel clouds drifting over a pink twilight sky with rounded, soft icons.';
      } else {
        wallpaperDesc = 'A vibrant neon arcade aesthetic with bubblegum purple accents.';
      }

      return `
        <p>By Day 5, your days and nights have completely inverted.</p>
        <p>During daylight hours, you’re still ${s.playerName}. You walk down to the corner store in your faded hoodie to buy instant ramen. You check your bank account—still bleeding dry. You ignore calls from unknown debt collectors. Everything about your real life feels grey, heavy, and exhausting.</p>
        <p>But around 11:00 PM, when you boot up the PC, you stop being him.</p>
        <p>You sit down, your feet naturally pulling up onto the chair cushions, knees tucked toward your chest. The desktop wallpaper is no longer default Windows; Gomez made you replace it with an aesthetic theme matching ${s.personaName}:</p>
        <p style="padding-left:1rem; color:var(--accent-soft);">${wallpaperDesc}</p>
        <p>Tonight, Gomez pings you to check in before your full daily routine begins.</p>
      `;
    },
    choices: [{ text: "Open Gomez's message and begin Act 2.", target: 'scene_act2_initiation' }]
  },
  scene_act2_initiation: {
    id: 'scene_act2_initiation',
    image: 'portrait_gomez',
    text: (s: GameState) => `
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> your reputation is stabilized. now the real work starts</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> from here on out, you manage your daily routine. every day you decide how to balance gaming for reputation, chatting with the servers, managing the core regulars, working on your body, and voice training</div>
        <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> remember: you aren't an avatar. you are becoming the product</div>
      </div>
      <p class="internal-thought">The daily loop is starting. Each day brings chances to earn money, grow your reputation, and let ${s.personaName} consume more of your waking life.</p>
    `,
    choices: [
      {
        text: 'Begin the daily cycle.',
        action: (s) => {
          s.day = 6;
          s.timeOfDay = 'Morning';
          s.femStage = 2;
        },
        target: 'scene_daily_loop'
      }
    ]
  },
};
