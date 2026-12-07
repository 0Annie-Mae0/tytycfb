import { EventContext, GamingEventDef } from './helpers';

/**
 * Orbiter-specific gaming events (unlocked once the regular is discovered).
 */
export function getGamingOrbiterEvents(ctx: EventContext): GamingEventDef[] {
  const { personaName, state } = ctx;
  const events: GamingEventDef[] = [];
  const discovered = state.discoveredRegulars || {};

// If Dominic has been discovered, add Dominic-specific gaming events
  if (discovered.dominic) {
    events.push({
      title: "Dominic's High-Stakes Spectator Wager",
      involvedRegular: 'dominic',
      narrative: `Dominic joins your private Discord stream to watch your ranked tournament match. He watches in calculating silence, then places a quiet high-stakes wager on you. When you win, the congratulations arrive like an evaluation. You are being measured. You are being claimed.`,
      chatLogs: [
        { sender: 'Dominic_V', senderClass: 'sender-dominic', message: `Composed performance, ${personaName}. A woman who represents me must always execute with poise.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Thank you, sir… I made sure not to disappoint you.` },
        { sender: 'Dominic_V', senderClass: 'sender-dominic', message: `You didn't. Keep your posture sharp for tomorrow.` }
      ]
    });
    events.push({
      title: "Dominic's Luxury Cosmetic Sponsorship",
      involvedRegular: 'dominic',
      narrative: `Before queuing, a surprise notification pops up on your screen. Dominic has gifted your account a prestige designer weapon skin bundle. A private note attached reads: 'My companion will not use base cosmetics in public lobbies.'`,
      chatLogs: [
        { sender: 'Dominic_V', senderClass: 'sender-dominic', message: `Equip the velvet skin set, ${personaName}. You should look refined from head to toe.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `It's gorgeous… thank you, Dominic 🖤` }
      ]
    });
  }

  // If Felix has been discovered, add Felix-specific gaming events
  if (discovered.felix) {
    events.push({
      title: "Felix Acts as Mistress's Personal Shield",
      involvedRegular: 'felix',
      narrative: `Felix joins as your dedicated submissive support. He refuses healing so your reserves stay full and throws his body in front of every shot meant for you. The whole lobby can hear how eagerly he offers himself.`,
      chatLogs: [
        { sender: 'felix_k', senderClass: 'sender-felix', message: `Mistress ${personaName}! Please let me take the hit for you! Don't let your health bar drop!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Good boy, Felix. Keep tanking and don't miss your stuns.` },
        { sender: 'felix_k', senderClass: 'sender-felix', message: `Y-Yes Mistress! It's an honor to die for you! 🙇‍♂️` }
      ]
    });
    events.push({
      title: "Felix's Panic Penance Tribute",
      involvedRegular: 'felix',
      narrative: `During an intense firefight, Felix accidentally body-blocks your grenade throw. In pure panic at disappointing his Mistress he stammers apologies over party chat and sends an instant apology tribute before the round even ends. The shame and the money arrive together.`,
      chatLogs: [
        { sender: 'felix_k', senderClass: 'sender-felix', message: `[CashApp: +$10.00] MISTRESS I'M SO SORRY! PLEASE PUNISH ME FOR GETTING IN YOUR WAY!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `I'll deal with your punishment later, Felix. Stay behind me.` }
      ]
    });
  }

  // If Adrian has been discovered, add Adrian-specific gaming events
  if (discovered.adrian) {
    events.push({
      title: 'Cozy Duo Co-op With Adrian',
      involvedRegular: 'adrian',
      narrative: `Adrian invites you to a cozy co-op session. The two of you laugh over voice as you flank enemy teams together. Adrian's warm, supportive energy puts you completely at ease, making you forget the outside world entirely.`,
      chatLogs: [
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `Haha you completely baited them! That was brilliant, ${personaName}!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Only because you covered my flank so well hehe :3` },
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `Always. I'd never let anything happen to you.` }
      ]
    });
    events.push({
      title: "Adrian's Daring Rescue",
      involvedRegular: 'adrian',
      narrative: `You get pinned behind enemy lines with zero health. Without hesitation, Adrian charges through heavy crossfire, deploying smoke grenades and pulling off a daring revival just as the countdown hits zero.`,
      chatLogs: [
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `Got you! Nobody touches my favorite girl!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Adrian, you crazy hero!! 💕` },
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `Told you I'd come get you, no matter what! ✨` }
      ]
    });
  }

  // If Gomez has been discovered/is active
  if (discovered.gomez) {
    events.push({
      title: "Gomez's Tactical Ambush Drills",
      involvedRegular: 'gomez',
      narrative: `Gomez hops into your voice channel to run drills. He calls out enemy rotations with surgical precision, coaching your reaction speed and discipline. By match end, you wipe the final squad flawlessly under his direction.`,
      chatLogs: [
        { sender: 'Gomez', senderClass: 'sender-gomez', message: `Clean flank. You're reacting like a pro now. Keep that sharp edge.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Learned from the best.` }
      ]
    });
  }

  
  return events;
}
