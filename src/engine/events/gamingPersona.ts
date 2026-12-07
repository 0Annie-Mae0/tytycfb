import { EventContext, GamingEventDef } from './helpers';

/**
 * Persona-exclusive gaming events (soft / goth / egirl).
 */
export function getGamingPersonaEvents(ctx: EventContext): GamingEventDef[] {
  const { personaName, handle, archetype, moneyGained } = ctx;
  const events: GamingEventDef[] = [];

  if (archetype === 'soft') {
    events.push({
      title: '🌸 Soft Persona Exclusive: The Pastel Angel Healer',
      narrative: `You lock in your delicate pastel support champion with angelic wings. Your squad treats keeping you alive as a sacred duty. They dive into fire for you. The chat fills with soft, hungry praise every time your voice comes over comms. They are not just protecting a teammate. They are protecting the performance.`,
      chatLogs: [
        { sender: 'KnightErrant', senderClass: 'sender-stranger', message: `nobody touches ${personaName} or you answer to my ultimate` },
        { sender: 'HealerSimp_07', senderClass: 'sender-kev', message: `best heals in the world!! please duo with me again!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `mmm… good boys. stay close to me.` }
      ]
    });
    events.push({
      title: '🌸 Soft Persona Exclusive: Cozy Sandbox Palace Co-op',
      narrative: `You stream a cozy sandbox building game to your community. Several regulars spend hours grinding rare materials just to construct a gigantic pastel pink palace with custom cherry blossom gardens in your honor.`,
      chatLogs: [
        { sender: 'BuilderBoy', senderClass: 'sender-stranger', message: `We finished the cherry blossom greenhouse for you ${personaName}!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `it's beautiful… you didn't have to do all this for me…` },
        { sender: 'QuietFan', senderClass: 'sender-felix', message: `[Tribute: +$${moneyGained || 8}.00] anything to make you smile!` }
      ]
    });
    events.push({
      title: '🌸 Soft Persona Exclusive: The Flustered Accidental Carry',
      narrative: `You timidly apologize in advance to your team, telling them you're feeling sleepy and nervous. But as the match heats up, your soft reflexes land every crucial shot. The lobby goes wild over your shy, flustered reactions to winning match MVP.`,
      chatLogs: [
        { sender: 'DuoPartner', senderClass: 'sender-stranger', message: `You said you were bad at this!! You literally just won us the round!!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `i-i was so nervous… but you made me feel safe enough to actually try…` }
      ]
    });
    events.push({
      title: '🌸 Soft Persona Exclusive: Gentle Squad Comms & Soothing Care',
      narrative: `During a high-pressure ranked overtime, your soft, melodic voice calls out enemy positions over team comms. Your teammates settle into a strange calm. Afterwards they admit the voice did more work than the callouts. Soft, controlled, and already something they want more of.`,
      chatLogs: [
        { sender: 'TiltedGamer_99', senderClass: 'sender-stranger', message: `I was ready to punch my monitor until ${personaName} started speaking… your voice is so soothing.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `deep breaths everyone! we did it together~ 🌸` },
        { sender: 'ChillVibes', senderClass: 'sender-kev', message: `Protect this girl at all costs!` }
      ]
    });
    events.push({
      title: '🌸 Soft Persona Exclusive: Cozy Tea Break Guard Duty',
      narrative: `You announce in team chat that you need to step away for thirty seconds to pour chamomile tea. Both teammates crouch right next to your idle character, swinging at anyone who gets near and guarding you with their digital lives.`,
      chatLogs: [
        { sender: 'Guardian_A', senderClass: 'sender-stranger', message: `Hurry back ${personaName}! Nobody touches you while you get your tea!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `back! thank you my brave knights :3` }
      ]
    });
  } else if (archetype === 'goth') {
    events.push({
      title: '🖤 Goth Persona Exclusive: The Aloof Sniper Matriarch',
      narrative: `You play the entire high-tier ranked match in complete, icy silence. With terrifying precision, you lock down the mid-lane and rack up an unbroken sniper streak. The enemy squad is completely paralyzed, typing into all-chat begging for your attention and acknowledging your total supremacy.`,
      chatLogs: [
        { sender: 'SubmissiveGamer', senderClass: 'sender-stranger', message: `${personaName} please headshot me again… your aim is terrifying` },
        { sender: 'EnemyCaptain', senderClass: 'sender-stranger', message: `she didn't even type back once. absolute queen.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Pathetic. Try aiming next time.` }
      ]
    });
    events.push({
      title: '🖤 Goth Persona Exclusive: Midnight Velvet Hex Lobby',
      narrative: `Queuing at 3:30 AM under ${handle}, you run into an underground squad of edgy regulars who treat your word as law. When an enemy tries to banter casually with you, your squad ruthlessly shuts them down and drops direct tributes to prove their loyalty.`,
      chatLogs: [
        { sender: 'Nocturne_X', senderClass: 'sender-felix', message: `Mistress ${personaName} doesn't waste words on randoms.` },
        { sender: 'CorvidFan', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained || 10}.00] Tribute for your late night coffee, queen.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Good boys.` }
      ]
    });
    events.push({
      title: '🖤 Goth Persona Exclusive: Cold Victory Execution',
      narrative: `You isolate the enemy team's arrogant leader in a 1v1 duel and dismantle him without taking a single scratch of damage. You finish him off and walk away without even emoting. The entire lobby chat erupts in awe at your cold, unbothered detachment.`,
      chatLogs: [
        { sender: 'HumiliatedGuy', senderClass: 'sender-stranger', message: `i got cooked… she didn't even look back at my box…` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `don't flatter yourself.` }
      ]
    });
    events.push({
      title: '🖤 Goth Persona Exclusive: The Silent 20-Frag Headhunter',
      narrative: `You queue into a hardcore deathmatch lobby. Not once do you turn on your microphone or use emotes. You execute twenty precision headshots with ruthless elegance. The opposition surrenders early, confessing in all-chat that they are honored to lose to you.`,
      chatLogs: [
        { sender: 'Vanquished_1', senderClass: 'sender-stranger', message: `She slaughtered our whole clan without uttering a syllable.` },
        { sender: 'ShadowFan_44', senderClass: 'sender-stranger', message: `Goth queen diff. Untouchable.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `...leave the lobby.` }
      ]
    });
    events.push({
      title: '🖤 Goth Persona Exclusive: Obsidian Crypt Boss Solo',
      narrative: `In a punishing dark fantasy raid, your teammates wipe within two minutes. Rather than resetting, you solo the massive obsidian boss with surgical dodges while your spectators watch in breathless veneration.`,
      chatLogs: [
        { sender: 'WipedTeammate', senderClass: 'sender-felix', message: `She's dodging frame-perfect… Mistress ${personaName} is a goddess…` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Watch and learn how to carry yourselves.` }
      ]
    });
  } else if (archetype === 'egirl') {
    events.push({
      title: '💋 E-Girl Persona Exclusive: The Bratty Trash-Talk Riot',
      narrative: `You drop into lobbies with chaotic, unhinged confidence. When an opponent tries to patronize you in all-chat, you hit them with a blistering, bratty roast and eliminate them three rounds in a row. Flustered and desperate to save face, he tips you cash just to stop roasting him.`,
      chatLogs: [
        { sender: 'ClownTarget', senderClass: 'sender-stranger', message: `bro stop targeting me 😭` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `then stop walking into my crosshairs honey, you're embarrassing yourself 💅✨` },
        { sender: 'ClownTarget', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained || 12}.00] ok truce please don't clip that!!` }
      ]
    });
    events.push({
      title: '💋 E-Girl Persona Exclusive: High-Stakes 1v1 Bidding War',
      narrative: `You open a custom 1v1 wager room in your server. Several wealthy orbiters place bids for the privilege of facing you on stream. You put on a dramatic, teasing show, laughing playfully as you collect their entrance tributes.`,
      chatLogs: [
        { sender: 'RichFanboy', senderClass: 'sender-kev', message: `[Tribute: +$${moneyGained || 15}.00] Pick me next ${personaName}! I promise I won't disappoint!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `only if you behave~ line up nicely boys 💋` }
      ]
    });
    events.push({
      title: '💋 E-Girl Persona Exclusive: Viral Clip Frenzy',
      narrative: `During an explosive teamfight, you hit an absurd trickshot while teasing your teammates over the microphone. A fan immediately clips the moment and posts it with neon glitter edits. Within twenty minutes, the clip pulls hundreds of views and a flood of new orbiters into your mentions.`,
      chatLogs: [
        { sender: 'ClipMaster', senderClass: 'sender-stranger', message: `THE FLICK WAS NASTY!! ${handle} is going viral on Twitter rn` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `make sure my hair looked cute in the thumbnail at least hehe 💕` }
      ]
    });
    events.push({
      title: '💋 E-Girl Persona Exclusive: The Victory Dance Selfie Bounty',
      narrative: `Before the final championship match, you tease your squad in voice: 'Win this match for me, and I might post a cute victory selfie on my private story.' The squad enters an unstoppable berserk trance and steamrolls the lobby in five minutes flat.`,
      chatLogs: [
        { sender: 'SquadLead', senderClass: 'sender-stranger', message: `LOBBY CLEARED!! QUEEN WHERE IS THE STORY UPDATE?!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `good job boys~ check your notifications in five minutes 💅💋` }
      ]
    });
    events.push({
      title: '💋 E-Girl Persona Exclusive: Simp Civil War 5v5 Custom',
      narrative: `You host a private 5v5 custom match where the winning team earns the privilege of carrying you through competitive queue all weekend. The orbiters clash with relentless intensity, desperate to prove their loyalty to you.`,
      chatLogs: [
        { sender: 'TryhardSimp_1', senderClass: 'sender-kev', message: `I will DIE before I let anyone else duo with ${personaName}!!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `fight hard sweeties, mama is watching~ 💕` }
      ]
    });
  }
  return events;
}
