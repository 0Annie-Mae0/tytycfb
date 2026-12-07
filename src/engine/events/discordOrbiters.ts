import { EventContext, DiscordEventDef } from './helpers';

/**
 * Ongoing Discord events for discovered orbiters.
 */
export function getDiscordOrbiterEvents(ctx: EventContext): DiscordEventDef[] {
  const { personaName, moneyGained, state } = ctx;
  const events: DiscordEventDef[] = [];
  const discovered = state.discoveredRegulars || {};

// If Dominic is discovered, add Dominic-specific Discord texting events
  if (discovered.dominic) {
    events.push({
      title: "Dominic's Posture & Demeanor Check",
      involvedRegular: 'dominic',
      narrative: `Dominic appears in the VIP channel while you are chatting. He evaluates your conversation with other members with an exacting eye, leaving an authoritative tip.`,
      chatLogs: [
        { sender: 'Dominic_V', senderClass: 'sender-dominic', message: `I trust you're sitting with proper posture at your desk, ${personaName}.` },
        { sender: 'Dominic_V', senderClass: 'sender-dominic', message: `[CashApp: +$${moneyGained}.00] A weekly stipend for your personal care. Do not let cheap chatter compromise your grace.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Understood, Dominic. Thank you for taking care of me.` }
      ]
    });
    events.push({
      title: "Dominic's Evening Wine & Dining Stipend",
      involvedRegular: 'dominic',
      narrative: `Dominic sends a direct message late in the evening between business dinners, dropping a financial tribute with instructions for your wardrobe.`,
      chatLogs: [
        { sender: 'Dominic_V', senderClass: 'sender-dominic', message: `Finishing late meetings tonight. [CashApp: +$${moneyGained}.00] Keep your skin moisturized and rest well.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `I will, sir. Have a wonderful rest of your evening 🖤` }
      ]
    });
  }

  // If Felix is discovered, add Felix-specific Discord texting events
  if (discovered.felix) {
    events.push({
      title: "Felix's Daily Obedience Report",
      involvedRegular: 'felix',
      narrative: `Felix nervously pings you in private DMs, submitting his daily obedience log and sending his regular devotional tribute to Mistress.`,
      chatLogs: [
        { sender: 'felix_k', senderClass: 'sender-felix', message: `Mistress ${personaName}… reporting in as commanded… I didn't touch myself today…` },
        { sender: 'felix_k', senderClass: 'sender-felix', message: `[CashApp: +$${moneyGained}.00] Here is my daily worship tribute… please tell me I was a good pet…` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Good boy, Felix. Keep listening and sending your tribute.` }
      ]
    });
    events.push({
      title: "Felix's Flustered Chastity Worship",
      involvedRegular: 'felix',
      narrative: `Felix reacts with trembling adoration to a photo of your desk fairy lights, confessing how deeply your aesthetic consumes his mind.`,
      chatLogs: [
        { sender: 'felix_k', senderClass: 'sender-felix', message: `[CashApp: +$${moneyGained}.00] Mistress ${personaName}… your fairy lights are so pretty… everything about you is divine…` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `I know, Felix. Make sure you stay locked until I say otherwise.` },
        { sender: 'felix_k', senderClass: 'sender-felix', message: `Yes Mistress!! 🙇‍♂️` }
      ]
    });
  }

  // If Adrian is discovered, add Adrian-specific Discord texting events
  if (discovered.adrian) {
    events.push({
      title: "Adrian's Acoustic Guitar Snippet",
      involvedRegular: 'adrian',
      narrative: `Adrian uploads a 30-second acoustic guitar clip to the music channel, mentioning that he wrote the melody thinking of your aesthetic. He sends a sweet coffee tribute alongside it.`,
      chatLogs: [
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `[Audio Upload: indie_melody_for_${personaName}.mp3 🎵]` },
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `[CashApp: +$${moneyGained}.00] Tuned my guitar tonight and this riff just came to me thinking about you!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Adrian… this is so beautiful! You're so talented 💕` }
      ]
    });
    events.push({
      title: "Adrian's Wholesome Game Art Demo",
      involvedRegular: 'adrian',
      narrative: `Adrian DMs you a private preview of a secret character animation from his game, eagerly waiting for your opinion like an excited puppy.`,
      chatLogs: [
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `You're the first person I'm showing this to! What do you think of the idle animation?` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `the flower crown detail is adorable! she looks so alive!` },
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `[CashApp: +$${moneyGained}.00] YES! That was totally inspired by your vibe. Thank you for being my muse! ✨` }
      ]
    });
  }

  // If Gomez is discovered/active
  if (discovered.gomez) {
    events.push({
      title: "Gomez's Tactical Audit & Tip",
      involvedRegular: 'gomez',
      narrative: `Gomez sends a private encrypted ping analyzing your server engagement metrics, acknowledging your rising influence and dropping a small bonus.`,
      chatLogs: [
        { sender: 'Gomez', senderClass: 'sender-gomez', message: `Reputation and engagement are up 35% this week. [CashApp: +$${moneyGained}.00] Don't let up. They're eating out of your hand.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Everything is going according to plan.` }
      ]
    });
  }

  
  return events;
}
