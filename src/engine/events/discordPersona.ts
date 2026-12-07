import { EventContext, DiscordEventDef } from './helpers';

/**
 * Persona-exclusive Discord texting events (soft / goth / egirl).
 */
export function getDiscordPersonaEvents(ctx: EventContext): DiscordEventDef[] {
  const { personaName, archetype, moneyGained } = ctx;
  const events: DiscordEventDef[] = [];

  if (archetype === 'soft') {
    events.push({
      title: '🌸 Soft Persona Exclusive: Bedtime Whispers in General Chat',
      narrative: `You drop into general chat at 1:00 AM typing sleepy, delicate messages with soft heart emojis. Several night-owls instantly stop their debates to check in on you, showering you with wholesome warm wishes and coffee stipends for tomorrow.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: `rubbing my eyes… so sleepy but don't wanna sleep yet hehe 🥺💤` },
        { sender: 'WarmKnight', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] Please make sure you rest well tonight ${personaName}! Drink some warm water!` },
        { sender: 'LofiLover', senderClass: 'sender-felix', message: `sweet dreams ${personaName}… you make this server so peaceful…` }
      ]
    });
    events.push({
      title: '🌸 Soft Persona Exclusive: Strawberry Milk & Pastel Desk Setup',
      narrative: `You upload a cute aesthetic photo of your pastel desk, featuring a carton of strawberry milk and a small plushie. The community chat erupts into pure adoration, with several users offering to fund more cute desk accessories.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: `[Photo Upload: pastel_desk_strawberry_milk.png 🍓]` },
        { sender: 'PastelSimp', senderClass: 'sender-stranger', message: `This is literally the cutest thing I've ever seen.` },
        { sender: 'CuteCollector', senderClass: 'sender-kev', message: `[CashApp: +$${moneyGained}.00] Buying you more strawberry milk tomorrow!!` }
      ]
    });
    events.push({
      title: '🌸 Soft Persona Exclusive: The Shy Secret Admirer DM',
      narrative: `A normally quiet member writes a polite, wholesome confession in your direct messages, expressing how your gentle attitude has inspired him to get through a brutal week. He sends a sweet allowance along with his gratitude.`,
      chatLogs: [
        { sender: 'GentleSoul_44', senderClass: 'sender-stranger', message: `I was having such a dark week until I started reading your chats. Thank you for existing ${personaName}.` },
        { sender: 'GentleSoul_44', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] Just a humble thank-you. Have a wonderful day.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `you have no idea how much this means to me… thank you from the bottom of my heart 💕` }
      ]
    });
    events.push({
      title: '🌸 Soft Persona Exclusive: Goodnight Audio Warmup & Whispered Thanks',
      narrative: `You record a tiny 4-second audio note of your soft, breathy voice wishing the server sweet dreams. When you post it in #general, the entire chat freezes before exploding with emotional adoration and spontaneous cash tips.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: `[Audio Note: sweet_dreams_everyone.mp3 🌸]` },
        { sender: 'StunnedSimp', senderClass: 'sender-stranger', message: `HER VOICE IS AN ANGEL'S WHISPER I CAN DIE HAPPY` },
        { sender: 'KindSupporter', senderClass: 'sender-felix', message: `[CashApp: +$${moneyGained}.00] Thank you for being our peace ${personaName}…` }
      ]
    });
    events.push({
      title: '🌸 Soft Persona Exclusive: Cozy Wishlist Unboxing Tease',
      narrative: `You casually mention needing fuzzy pink slippers and scented vanilla candles for your desk setup. A server regular buys them instantly and sends extra money for warm cider.`,
      chatLogs: [
        { sender: 'CiderSimp', senderClass: 'sender-stranger', message: `Order confirmed for delivery tomorrow ${personaName}! [CashApp: +$${moneyGained}.00]` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `you are way too kind to me… I don't know what to say 🥺💕` }
      ]
    });
  } else if (archetype === 'goth') {
    events.push({
      title: '🖤 Goth Persona Exclusive: Left on Delivered for Four Hours',
      narrative: `An over-eager server member sends you three long messages begging for your attention. You leave him on delivered for four full hours. Panicked that he offended you, he sends an urgent tribute with a humble apology just to coax a single response.`,
      chatLogs: [
        { sender: 'DesperateSimp', senderClass: 'sender-stranger', message: `did I say something wrong? please don't be mad at me…` },
        { sender: 'DesperateSimp', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] I'm so sorry for bothering you Mistress ${personaName}!!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `...be patient next time.` }
      ]
    });
    events.push({
      title: '🖤 Goth Persona Exclusive: Midnight Darkwave Cassette Share',
      narrative: `You post a link to a rare, melancholic darkwave track in the server music channel. The chat goes quiet in reverence of your mysterious, exquisite musical taste. Regulars compete to tell you how cultured you are.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: `[Link: underground_darkwave_reverie.wav 🥀]` },
        { sender: 'GothEnthusiast', senderClass: 'sender-stranger', message: `Your taste is immaculate… where do you find this stuff?` },
        { sender: 'ShadowAdmirer', senderClass: 'sender-felix', message: `[CashApp: +$${moneyGained}.00] Tribute to my favorite queen of shadows.` }
      ]
    });
    events.push({
      title: '🖤 Goth Persona Exclusive: Cold Velvet Single-Sentence Command',
      narrative: `When someone asks what it takes to get special permissions in your private corner of the server, your cold, uncompromising response commands instant respect and obedience across the room.`,
      chatLogs: [
        { sender: 'HopefulSub', senderClass: 'sender-stranger', message: `how do I earn a role in your private lounge ${personaName}?` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `You don't ask. You send tribute and wait.` },
        { sender: 'HopefulSub', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] Understood Mistress. I will wait.` }
      ]
    });
    events.push({
      title: '🖤 Goth Persona Exclusive: Sarcastic Rig & Desk Roast',
      narrative: `A member nervously posts a picture of his battle station asking for your opinion. You deliver a scathing, aristocratic three-sentence critique of his cable management and RGB lighting. Thrilled by your attention, he sends an immediate tribute to fix it.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: `Your neon rainbow lights look like a cheap carnival booth. Turn them off and clean your wires.` },
        { sender: 'HumbledFan', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] YES MISTRESS RIGHT AWAY MISTRESS` }
      ]
    });
  } else if (archetype === 'egirl') {
    events.push({
      title: '💋 E-Girl Persona Exclusive: The Midnight Boba & Pizza Bounty',
      narrative: `You post a picture of your empty desk at midnight with the caption 'someone buy your favorite girl late-night snacks or I'm never streaming again 😤💅'. Within three minutes, multiple orbiters rush to foot the bill.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: `starving and suffering… who is treating me tonight? 💕` },
        { sender: 'SnackDaddy_99', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] DoorDash on me tonight ${personaName}!! Enjoy!` },
        { sender: 'PizzaBoy', senderClass: 'sender-kev', message: `NOOO I wanted to buy it for her first!! 😭` }
      ]
    });
    events.push({
      title: '💋 E-Girl Persona Exclusive: Chaotic VIP Lounge Confessions',
      narrative: `You host a late-night unfiltered Q&A in the VIP patron lounge. You give cheeky, teasing responses that make the male members lose their minds with embarrassment and devotion.`,
      chatLogs: [
        { sender: 'CuriousFan', senderClass: 'sender-stranger', message: `What kind of guys do you actually like IRL ${personaName}?` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `ones with high credit limits who don't ask boring questions 💋` },
        { sender: 'CuriousFan', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] LMAOOO fair enough queen!!` }
      ]
    });
    events.push({
      title: '💋 E-Girl Persona Exclusive: Suggestive Custom Status Tease',
      narrative: `You update your Discord status to a suggestive, playful snippet: 'thinking about someone special… but you have to guess who 👀'. Your direct messages blow up as five different guys desperately try to confirm if it's them.`,
      chatLogs: [
        { sender: 'SimpSquad_1', senderClass: 'sender-stranger', message: `is it me? please tell me it's me` },
        { sender: 'SimpSquad_2', senderClass: 'sender-kev', message: `[CashApp: +$${moneyGained}.00] Hint please?! I need to know!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `keep guessing boys~ 😌` }
      ]
    });
    events.push({
      title: '💋 E-Girl Persona Exclusive: Bidding War for Duo Queue Priority',
      narrative: `You casually announce that you have an open slot in your private voice channel tomorrow evening. Three orbiters start aggressively outbidding each other with tips to claim the spot beside you.`,
      chatLogs: [
        { sender: 'Simp_A', senderClass: 'sender-stranger', message: `[CashApp: +$${moneyGained}.00] First bid on the duo spot!` },
        { sender: 'Simp_B', senderClass: 'sender-kev', message: `[CashApp: +$${moneyGained + 5}.00] I outbid him! She's playing with ME!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `omg you boys are so competitive… keep going~ 💅💋` }
      ]
    });
  }
  return events;
}
