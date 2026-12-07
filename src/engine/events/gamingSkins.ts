import { getAllSkins } from '../../data/skins';
import { EventContext, GamingEventDef, getRandomInt } from './helpers';

/**
 * Random skin-gift gaming events (only when the player still has unowned skins).
 */
export function getGamingSkinEvents(
  ctx: EventContext,
  randomFn: () => number = Math.random
): GamingEventDef[] {
  const { personaName, archetype, state } = ctx;
  const events: GamingEventDef[] = [];

  const allSkins = getAllSkins();
  const unlockedSet = new Set(state.unlockedSkins || []);
  const unownedSkins = allSkins.filter((s) => !unlockedSet.has(s.id));

  if (unownedSkins.length === 0) return events;

  const skinToGift = unownedSkins[getRandomInt(0, unownedSkins.length - 1, randomFn)];

  events.push({
    title: `🎁 A Devoted Teammate Bought You the ${skinToGift.name}!`,
    narrative: `After carrying the lobby and bantering playfully over voice comms, a wealthy teammate is so mesmerized by you that he buys the ${skinToGift.name} (${skinToGift.icon}) and gifts it straight to your account! His attached note reads: 'For our queen, you deserve to look stunning in every match.'`,
    giftedSkinId: skinToGift.id,
    chatLogs: [
      { sender: 'WhaleSimp_X', senderClass: 'sender-stranger', message: `Please accept the ${skinToGift.name}, ${personaName}. Watching you play in it would make my whole week.` },
      { sender: `${personaName}`, senderClass: 'sender-player', message: archetype === 'goth' ? `...you didn't have to, but I'll wear it.` : archetype === 'egirl' ? `OMGGG you're the sweetest!! thank you baby~ 💋` : `omg no way?! you really bought this for me?! thank you so much 🥺💕` }
    ]
  });

  events.push({
    title: `🎁 Enemy Converts Mid-Match and Gifts ${skinToGift.name}`,
    narrative: `An enemy player who spent the whole match hunting you suddenly sends you a friend request along with a gifted cosmetic bundle: the ${skinToGift.name} (${skinToGift.icon})! He confesses in all-chat that he fell in love with your style and wanted you to have the prettiest loadout.`,
    giftedSkinId: skinToGift.id,
    chatLogs: [
      { sender: 'Enemy_Simp99', senderClass: 'sender-stranger', message: `I couldn't even focus on aiming because of you ${personaName}... enjoy the new skin!` },
      { sender: `${personaName}`, senderClass: 'sender-player', message: `aww that is so generous of you, thank you~ ✨` }
    ]
  });

  return events;
}
