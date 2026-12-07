import { getAllSkins } from '../../data/skins';
import { EventContext, DiscordEventDef, getRandomInt } from './helpers';

/**
 * Random skin-gift Discord events (only when unowned skins remain).
 */
export function getDiscordSkinEvents(
  ctx: EventContext,
  randomFn: () => number = Math.random
): DiscordEventDef[] {
  const { personaName, archetype, state } = ctx;
  const events: DiscordEventDef[] = [];

  const allSkins = getAllSkins();
  const unlockedSet = new Set(state.unlockedSkins || []);
  const unownedSkins = allSkins.filter((s) => !unlockedSet.has(s.id));

  if (unownedSkins.length === 0) return events;

  const skinToGift = unownedSkins[getRandomInt(0, unownedSkins.length - 1, randomFn)];

  events.push({
    title: `🎁 A Devoted Regular Surprises You with a Gifted Skin: ${skinToGift.name}!`,
    narrative: `While chatting in Discord, a notification pops into your direct messages from a devoted community regular. He sent you an activation code for the ${skinToGift.name} (${skinToGift.icon})! He writes: 'Saw this in the cosmetics shop and immediately thought it was designed for you. Please wear it when you game!'`,
    giftedSkinId: skinToGift.id,
    chatLogs: [
      { sender: 'DevotedOrbiter_7', senderClass: 'sender-stranger', message: `[Gift Code: ${skinToGift.id}_REDEEM] Hope you love the ${skinToGift.name} ${personaName}! You're going to look so cute in it!` },
      { sender: `${personaName}`, senderClass: 'sender-player', message: archetype === 'goth' ? `...you have surprisingly good taste. Thank you.` : archetype === 'egirl' ? `NO WAY!! You actually bought it for me?! You're the best! 💋` : `oh my goodness… thank you so much! I'm equipping it right away 🥺💕` }
    ]
  });

  events.push({
    title: `🎁 Server Crowdfunds Your Dream Skin: ${skinToGift.name}!`,
    narrative: `The server members noticed you admiring the ${skinToGift.name} (${skinToGift.icon}) in the shop. In secret, several regulars pooled their CashApp donations together and bought it for you as a community milestone tribute!`,
    giftedSkinId: skinToGift.id,
    chatLogs: [
      { sender: 'CommunityMod', senderClass: 'sender-kev', message: `Surprise ${personaName}! We all chipped in to get you the ${skinToGift.name}! Milestone unlocked!` },
      { sender: `${personaName}`, senderClass: 'sender-player', message: `you guys are the most incredible community ever… I love you all so much 💖` }
    ]
  });

  return events;
}
