import { EventContext, DiscordEventDef } from './helpers';

/**
 * First-contact discovery events for Dominic, Felix, Adrian.
 * Returned only while that regular is still undiscovered.
 */
export function getDiscordDiscoveryEvents(ctx: EventContext): DiscordEventDef[] {
  const { personaName, archetype, moneyGained, state } = ctx;
  const discovered = state.discoveredRegulars || {
    dominic: false,
    felix: false,
    adrian: false,
    gomez: true
  };

  const discoveryEvents: DiscordEventDef[] = [];

  if (!discovered.dominic) {
    discoveryEvents.push({
      targetRegular: 'dominic',
      title: 'A Mysterious High-Roller Approaches (Dominic Discovered!)',
      narrative: `While you are chatting in the server, a verified high-roller with an immaculate grey avatar (Dominic_V) takes notice of your messages. He observes your phrasing and composure with calculating interest, sending an unsolicited CashApp tribute to test your reaction.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: archetype === 'goth' ? `someone who knows how to behave in chat for once.` : archetype === 'soft' ? `good evening everyone~ hope your week is treating you kindly ✨` : `vip lounge is lively tonight what are we talking about?` },
        { sender: 'Dominic_V', senderClass: 'sender-dominic', message: `Rare to see genuine composure in an online room. [CashApp: +$${moneyGained}.00] Take it and maintain your dignity, ${personaName}.` },
        { sender: 'Dominic_V', senderClass: 'sender-dominic', message: `I will be watching your progress.` }
      ]
    });
  }

  if (!discovered.felix) {
    discoveryEvents.push({
      targetRegular: 'felix',
      title: 'A Flustered Supporter Stammers (Felix Discovered!)',
      narrative: `A shy user with a flushed anime avatar named felix_k sends a trembling response to your message in #general. Overwhelmed by your aesthetic, he stammers an apology for speaking to you and sends an instant tribute, begging if he may message your coffee fund.`,
      chatLogs: [
        { sender: `${personaName}`, senderClass: 'sender-player', message: archetype === 'goth' ? `stop being so pathetic in my mentions.` : archetype === 'soft' ? `aww don't be nervous silly, you can talk to me! 🥺` : `who told you that you could speak without tribute first? 💅` },
        { sender: 'felix_k', senderClass: 'sender-felix', message: `I-I'm so sorry for messaging you Mistress— I mean ${personaName}!! [CashApp: +$${moneyGained}.00] Please may I support your coffee fund?` },
        { sender: 'felix_k', senderClass: 'sender-felix', message: `I will be quiet and wait for permission…` }
      ]
    });
  }

  if (!discovered.adrian) {
    discoveryEvents.push({
      targetRegular: 'adrian',
      title: 'A Soft-Spoken Developer Says Hello (Adrian Discovered!)',
      narrative: `A quiet developer named adrian_codes reacts to one of your messages with a thoughtful, kind reply. He seems genuine—interested in the person behind the aesthetic rather than the performance alone. A small coffee tip arrives with no strings attached.`,
      chatLogs: [
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `Hey ${personaName}. Your presence in this server is genuinely calming. [CashApp: +$${moneyGained}.00] No pressure—just wanted to say hi.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: archetype === 'soft' ? `that's really sweet of you, Adrian… thank you ✨` : archetype === 'goth' ? `…noted. Appreciate the lack of desperation.` : `aww hi cutie~ thanks for the tip 💕` },
        { sender: 'adrian_codes', senderClass: 'sender-adrian', message: `Anytime. Hope the rest of your night is kind to you.` }
      ]
    });
  }

  return discoveryEvents;
}
