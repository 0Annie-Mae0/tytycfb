// scenes/orbiters.ts — Dominic, Felix, Adrian, Gomez deep events
import { GameState } from '../types/game';
import { advanceTimeOfDay } from '../engine/gameEngine';

export const scenes = {
  event_dominic: {
    id: 'event_dominic',
    image: 'portrait_dominic',
    text: (s: GameState) => {
      if (s.dominicStep === 0) {
        return `
          <div class="chat-stream">
            <div class="chat-line"><span class="chat-sender sender-dominic">Dominic_V:</span> Good evening, ${s.personaName}. I expect you've been taking care of your posture.</div>
            <div class="chat-line"><span class="chat-sender sender-dominic">Dominic_V:</span> I don't tolerate sloppiness in women I spoil. Here is $100 for your weekly expenses. Ensure your nails are clean.</div>
          </div>
          <p class="internal-thought">He speaks like he already owns the result. The money arrives with instructions. A dark part of you answers to both.</p>
        `;
      } else if (s.dominicStep === 1) {
        return `
          <div class="chat-stream">
            <div class="chat-line"><span class="chat-sender sender-dominic">Dominic_V:</span> I have a task for you tonight, ${s.personaName}.</div>
            <div class="chat-line"><span class="chat-sender sender-dominic">Dominic_V:</span> A man in my position needs to know if the girl he's investing in knows how to treat male anatomy with respect.</div>
            <div class="chat-line"><span class="chat-sender sender-dominic">Dominic_V:</span> [IMAGE: Private Attachment - Clean, heavy, older male shaft resting against silk sheets]</div>
            <div class="chat-line"><span class="chat-sender sender-dominic">Dominic_V:</span> Give me a clinical, respectful rating. No vulgarity. Tell me what a girl like you thinks of it.</div>
          </div>
          <p class="internal-thought">The photo is clinical and deliberate. He is testing whether the girl he is building will look at him the way he expects. Your throat tightens. The persona has to answer.</p>
        `;
      } else {
        return `
          <div class="chat-stream">
            <div class="chat-line"><span class="chat-sender sender-dominic">Dominic_V:</span> My executive retreat is coming up next month in your city, ${s.personaName}.</div>
            <div class="chat-line"><span class="chat-sender sender-dominic">Dominic_V:</span> Here is $250. Go shopping for a proper dress and heels. When you meet me at the hotel lounge, you will look like a lady on my arm.</div>
          </div>
          <p class="internal-thought">He's paying for you to physically transition into his high-end companion.</p>
        `;
      }
    },
    choices: [
      {
        text: 'Acknowledge Dominic obediently.',
        condition: (s) => s.dominicStep === 0,
        hint: '+2 Dominic, +1 Soft, +$100 Money',
        action: (s) => {
          s.dominicPoints += 2;
          s.soft += 1;
          s.money += 100;
          s.dominicStep = 1;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      },
      {
        text: 'Submit respectful, flattering dick rating: “It looks powerful and sophisticated, sir… perfect for someone like you 🖤”',
        condition: (s) => s.dominicStep === 1,
        hint: '+4 Dominic, +3 Validation (Slutty), +$150 Money',
        action: (s) => {
          s.dominicPoints += 4;
          s.slutty += 3;
          s.money += 150;
          s.dominicStep = 2;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      },
      {
        text: 'Accept the $250 wardrobe funds and promise to be ready.',
        condition: (s) => s.dominicStep >= 2,
        hint: '+4 Dominic, +$250 Money, Visual Disguise & Workout Unlocked',
        action: (s) => {
          s.dominicPoints += 3;
          s.money += 250;
          s.visualLadder = Math.max(s.visualLadder, 2);
          s.unlockedWorkout = true;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      }
    ]
  },
  event_felix: {
    id: 'event_felix',
    image: 'portrait_felix',
    text: (s: GameState) => {
      if (s.felixStep === 0) {
        return `
          <div class="chat-stream">
            <div class="chat-line"><span class="chat-sender sender-felix">felix_k:</span> Mistress ${s.personaName}… thank you for allowing me to message you…</div>
            <div class="chat-line"><span class="chat-sender sender-felix">felix_k:</span> $40 sent. Please… tell me I was a good boy today. I need to hear it from you.</div>
          </div>
          <p class="internal-thought">He is already yours. The more cold and precise you are, the harder he falls. This is the easiest money you will ever make, and the most intoxicating power you have ever held.</p>
        `;
      } else if (s.felixStep === 1) {
        return `
          <div class="chat-stream">
            <div class="chat-line"><span class="chat-sender sender-felix">felix_k:</span> Mistress… I’m shaking.</div>
            <div class="chat-line"><span class="chat-sender sender-felix">felix_k:</span> I’ve been locked for 48 hours. Cage is tight. I can’t touch myself without your permission. Please… send a voice note. A countdown. Tell me when I’m allowed to cum. Or tell me I’m not. $75 tribute attached. I’ll wait as long as you want.</div>
          </div>
          <p class="internal-thought">He is handing you the keys to his body. Your voice — the same voice you are training to sound more feminine every day — is the only thing that can release him. The power is dizzying. So is the knowledge that he has no idea who is actually speaking.</p>
        `;
      } else {
        return `
          <div class="chat-stream">
            <div class="chat-line"><span class="chat-sender sender-felix">felix_k:</span> Mistress ${s.personaName}… weekly deposit cleared. $180.</div>
            <div class="chat-line"><span class="chat-sender sender-felix">felix_k:</span> Command me. Tell me what to buy you next. Tell me how to hurt for you. I want to be completely ruined under your control.</div>
          </div>
          <p class="internal-thought">His money, his orgasm, his self-respect — all of it lives in the palm of your hand. You barely have to try. The more you become ${s.personaName}, the more of him you own.</p>
        `;
      }
    },
    choices: [
      {
        text: 'Praise him coldly: “Good boy, Felix. Keep sending tribute.”',
        condition: (s) => s.felixStep === 0,
        hint: '+2 Felix, +2 Dominant, +$40 Money',
        action: (s) => {
          s.felixPoints += 2;
          s.dominant += 2;
          s.money += 40;
          s.felixStep = 1;
          s.unlockedVoiceTraining = true;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      },
      {
        text: 'Send a breathy, strict voice command controlling his countdown.',
        condition: (s) => s.felixStep === 1,
        hint: '+4 Felix, +3 Dominant, +2 Validation, +$75 Money, Voice Training Unlocked',
        action: (s) => {
          s.felixPoints += 4;
          s.dominant += 3;
          s.slutty += 2;
          s.money += 75;
          s.felixStep = 2;
          s.unlockedVoiceTraining = true;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      },
      {
        text: 'Order him to forward his allowance: “Be quiet and send the tribute, pet.”',
        condition: (s) => s.felixStep >= 2,
        hint: '+3 Felix, +3 Dominant, +$180 Money',
        action: (s) => {
          s.felixPoints += 3;
          s.dominant += 3;
          s.money += 180;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      }
    ]
  },
  event_adrian: {
    id: 'event_adrian',
    image: 'portrait_adrian',
    text: (s: GameState) => {
      if (s.adrianStep === 0) {
        return `
          <div class="chat-stream">
            <div class="chat-line"><span class="chat-sender sender-adrian">adrian_codes:</span> Hey ${s.personaName}! I saw you were active in the server.</div>
            <div class="chat-line"><span class="chat-sender sender-adrian">adrian_codes:</span> I was working on that indie game shader I told you about. Thought maybe we could chill in a private call while I work? No pressure at all!</div>
          </div>
          <p class="internal-thought">There's no kink or manipulation here. Just genuine, wholesome affection. It makes your chest ache with sweet guilt.</p>
        `;
      } else if (s.adrianStep === 1) {
        return `
          <div class="chat-stream">
            <div class="chat-line"><span class="chat-sender sender-adrian">adrian_codes:</span> Hey… you up?</div>
            <div class="chat-line"><span class="chat-sender sender-adrian">adrian_codes:</span> I tuned my acoustic guitar tonight. I know you said you had a stressful week, so I learned that indie ballad you like. Can I play it for you on voice?</div>
          </div>
          <p class="internal-thought">He learned a whole song just to soothe the version of you that exists in his head. The kindness is real. The girl it is aimed at is still under construction.</p>
        `;
      } else {
        return `
          <div class="chat-stream">
            <div class="chat-line"><span class="chat-sender sender-adrian">adrian_codes:</span> ${s.personaName}… I know we've never met in person, but you're honestly the most special girl I've ever spoken to.</div>
            <div class="chat-line"><span class="chat-sender sender-adrian">adrian_codes:</span> I saved up for a flight to visit you whenever you're ready. I want to take you on a real date. No screens. Just you and me.</div>
          </div>
          <p class="internal-thought">He wants the real thing. Not the voice. Not the cropped photos. The body. If you keep answering him, ${s.personaName} will have to become something that can walk into a room and not break the spell.</p>
        `;
      }
    },
    choices: [
      {
        text: 'Join his call and keep him company.',
        condition: (s) => s.adrianStep === 0,
        hint: '+3 Adrian, +2 Soft',
        action: (s) => {
          s.adrianPoints += 3;
          s.soft += 2;
          s.adrianStep = 1;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      },
      {
        text: 'Listen to Adrian play guitar and sing softly over the call.',
        condition: (s) => s.adrianStep === 1,
        hint: '+4 Adrian, +4 Soft',
        action: (s) => {
          s.adrianPoints += 4;
          s.soft += 4;
          s.adrianStep = 2;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      },
      {
        text: 'Whisper back emotionally: “Adrian… I want that more than you know.”',
        condition: (s) => s.adrianStep >= 2,
        hint: '+4 Adrian, Deep Romance Locked',
        action: (s) => {
          s.adrianPoints += 4;
          s.soft += 3;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      }
    ]
  },
  event_gomez: {
    id: 'event_gomez',
    image: 'portrait_gomez',
    text: (s: GameState) => {
      return `
        <div class="chat-stream">
          <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> let's review your numbers, kid.</div>
          <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> Reputation is sitting at ${s.rep}. Body Femininity: ${s.bodyFemininity}%. Voice Ladder: ${s.voiceLadder}.</div>
          <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> keep training your voice and hitting glute/waist workouts. once your body reaches 50%, you'll look convincing in skirts and bodycon dresses without hiding behind baggy hoodies.</div>
          <div class="chat-line"><span class="chat-sender sender-gomez">Gomez:</span> Dominic wants an escort, Felix wants a goddess, Adrian wants a girlfriend, and I want a streamer empire. do not slack off.</div>
        </div>
        <p class="internal-thought">Gomez is the architect. He does not want the fantasy for himself. He wants the finished product that can extract money from the ones who do. Every metric he tracks is a step deeper into the skin you are growing.</p>
      `;
    },
    choices: [
      {
        text: 'Thank Gomez for the strategic breakdown.',
        hint: '+2 Gomez',
        action: (s) => {
          s.gomezPoints += 2;
          s.timeOfDay = advanceTimeOfDay(s.timeOfDay);
        },
        target: 'scene_daily_loop'
      }
    ]
  },
};
