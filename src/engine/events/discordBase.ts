import { EventContext, DiscordEventDef } from './helpers';

/**
 * Core Discord community events + first-time unlock triggers for voice training / workout.
 */
export function getDiscordBaseEvents(ctx: EventContext): DiscordEventDef[] {
  const { personaName, archetype, moneyGained, state } = ctx;
  const events: DiscordEventDef[] = [
    {
      title: 'The Boba & Coffee Tribute',
      narrative: `You drop into the server's #general chat and mention that you're staying up late feeling a bit drained. Within three minutes, a server regular pings you with a direct CashApp tribute to cheer you up.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: archetype === 'soft' ? `so sleepy tonight… wish i had some warm tea or iced boba 🥺` : archetype === 'goth' ? `another night awake. living on dark roasts and caffeine.` : `late night grind never stops someone send me boba stat 🧋` },
        { sender: 'SimpLord_01', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] go get your favorite boba tomorrow ${personaName}! you deserve it 💕` },
        { sender: 'Ghosty', senderClass: 'sender-kev', message: `♥♥♥ (reacted with glowing hearts)` }
      ]
    },
    {
      title: 'The Spicy Meme & All-Chat Banter',
      narrative: `You share a witty, aesthetic meme in the community media channel. The server erupts with reactions and lively banter. One of your admirers tips you a quick allowance for making his night.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: `[Shared an aesthetic meme matching ${personaName}'s archetype]` },
        { sender: 'MemeConnoisseur', senderClass: 'sender-stranger', message: `LMAO this is too accurate. your humor is unmatched` },
        { sender: 'NightSurfer', senderClass: 'sender-stranger', message: `[Tribute: +$${moneyGained}.00] Thanks for the laugh tonight, ${personaName}.` }
      ]
    },
    {
      title: 'The Sweet Night Owl Direct Message',
      narrative: `A quiet server regular reaches out in DMs, thanking you for being so welcoming in the server. He confesses that talking with you is the highlight of his lonely week and sends a modest token of appreciation.`,
      chatLogs: [
        { sender: 'LonelyNightOwl', senderClass: 'sender-stranger', message: `Hey ${personaName}… sorry if this is random, but you're honestly the sweetest girl in the server.` },
        { sender: 'LonelyNightOwl', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] Just wanted to send a little tribute. Hope you sleep well tonight.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `aww that’s so thoughtful of you… thank you so much 💕` }
      ]
    },
    {
      title: 'VIP Lounge Affection Duel',
      narrative: `You pop into the server's VIP channel. Two chat regulars immediately start competing for your attention, exchanging playful banter over who supports your stream wishlist more. One tips you on the spot to prove his devotion.`,
      chatLogs: [
        { sender: 'OrbitBoy_A', senderClass: 'sender-kev', message: `I was literally the first one to say good morning to ${personaName} today` },
        { sender: 'OrbitBoy_B', senderClass: 'sender-stranger', message: `Yeah but I'm sending tribute right now. [CashApp: +$${moneyGained}.00]` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `be nice to each other you two hehe~ 😌` }
      ]
    },
    {
      title: 'Late Night Affirmation Shower',
      narrative: `You mention in the chat that you've had a long week. Several users jump in with wholesome compliments, telling you how much better the server has been since you joined, and pooling together a sweet tip.`,
      chatLogs: [
        { sender: 'WarmVibes', senderClass: 'sender-stranger', message: `Don't be so hard on yourself ${personaName}, we all love having you here!` },
        { sender: 'LoyalFan_22', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] treat yourself to something nice tomorrow please!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `you guys are genuinely so sweet to me… thank you 💕` }
      ]
    }
  ];

// If Voice Training is not unlocked yet, add the event where someone asks for a voice note!
  if (!state.unlockedVoiceTraining) {
    events.push({
      title: 'A Simp Begs for a Voice Note (Voice Training Unlocked!)',
      narrative: `While typing in the server voice lounge, a generous member notices your active status. He offers a direct cash bounty if you can record even a 3-second audio clip saying goodnight to the channel. You realize you can't stall forever—you urgently need to begin training your pitch and larynx control before you speak into the microphone!`,
      chatLogs: [
        { sender: 'VoiceLover_99', senderClass: 'sender-stranger', message: `hey ${personaName}… you have such a pretty typing vibe… would you ever send a voice note? 🥺` },
        { sender: 'VoiceLover_99', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] I'll pay double if you can just whisper goodnight to the channel!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `m-maybe soon… need to get my mic set up properly first hehe 🙈` }
      ],
      unlocksVoiceTraining: true
    });
  }

  // If Working Out is not unlocked yet, add the event where someone offers to buy the player clothes!
  if (!state.unlockedWorkout) {
    events.push({
      title: 'A Supporter Offers to Buy You Clothes (Working Out Unlocked!)',
      narrative: `A dedicated supporter messages you asking if you have an online clothing wishlist. He wants to buy you a pleated skirt, thigh-high stockings, and a form-fitting top. Staring down at your male waist and boxy frame, a surge of adrenaline hits you: if you want to look convincing wearing feminine outfits, you need to start training your waist, hips, and curves immediately!`,
      chatLogs: [
        { sender: 'OutfitSimp', senderClass: 'sender-stranger', message: `Do you have an Amazon wishlist ${personaName}? I really want to buy you that pastel skirt and thigh-highs set you mentioned!` },
        { sender: 'OutfitSimp', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] Here's a deposit toward your wardrobe fund! Please let me spoil you!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `omg that’s so sweet of you… let me get my measurements together first 💕` }
      ],
      unlocksWorkout: true
    });
  }

  
  return events;
}
