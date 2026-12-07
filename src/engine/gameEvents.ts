import { GameState, EventResult } from '../types/game';
import { getSkinById } from '../data/skins';
import { getRandomInt, EventContext } from './events/helpers';
import { getGamingBaseEvents } from './events/gamingBase';
import { getGamingOrbiterEvents } from './events/gamingOrbiters';
import { getGamingPersonaEvents } from './events/gamingPersona';
import { getGamingSkinEvents } from './events/gamingSkins';
import { getDiscordDiscoveryEvents } from './events/discordDiscovery';
import { getDiscordBaseEvents } from './events/discordBase';
import { getDiscordOrbiterEvents } from './events/discordOrbiters';
import { getDiscordPersonaEvents } from './events/discordPersona';
import { getDiscordSkinEvents } from './events/discordSkins';

// Re-export helper so existing imports keep working
export { getRandomInt } from './events/helpers';

/**
 * Random gaming events pool for action_play_games.
 * Generates 15-20 reputation, and occasional tips/tournament spoils.
 * Unlocks specialized regular-themed events when Dominic, Felix, Adrian, or Gomez are discovered.
 */
export function generateGamingEvent(state: GameState, randomFn = Math.random): EventResult {
  const repGained = getRandomInt(15, 20, randomFn);
  const bonusChance = randomFn();
  const moneyGained = bonusChance > 0.65 ? getRandomInt(5, 15, randomFn) : 0;

  const personaName = state.personaName || 'Luna';
  const handle = state.accountName ? `@${state.accountName}` : '@anon';
  const archetype = state.personaType || 'soft';

  const ctx: EventContext = {
    personaName,
    handle,
    archetype,
    moneyGained,
    state
  };

  const events = [
    ...getGamingBaseEvents(ctx),
    ...getGamingOrbiterEvents(ctx),
    ...getGamingPersonaEvents(ctx),
    ...getGamingSkinEvents(ctx, randomFn)
  ];

  // Check equipped skin stat boost (+1 soft for cute, +1 slutty for lewd, +1 dominance for goth)
  const equippedSkin = state.equippedSkin ? getSkinById(state.equippedSkin) : undefined;
  let skinStatBoost: { stat: 'soft' | 'slutty' | 'dominant'; amount: number } | undefined;
  if (equippedSkin) {
    if (equippedSkin.category === 'cute') {
      skinStatBoost = { stat: 'soft', amount: 1 };
    } else if (equippedSkin.category === 'lewd') {
      skinStatBoost = { stat: 'slutty', amount: 1 };
    } else if (equippedSkin.category === 'goth') {
      skinStatBoost = { stat: 'dominant', amount: 1 };
    }
  }

  const selected = events[getRandomInt(0, events.length - 1, randomFn)];

  let finalNarrative = selected.narrative;
  if (equippedSkin && skinStatBoost) {
    const boostLabel =
      skinStatBoost.stat === 'soft'
        ? '+1 Soft'
        : skinStatBoost.stat === 'slutty'
          ? '+1 Validation (Slutty)'
          : '+1 Dominance';
    finalNarrative += `\n\n<p class="equipped-skin-bonus-note"><strong>Equipped Skin Bonus:</strong> ${equippedSkin.icon} ${equippedSkin.name} (<span class="bonus-stat-tag">${boostLabel}</span> stat boost applied to this match!)</p>`;
  }

  return {
    title: selected.title,
    narrative: finalNarrative,
    chatLogs: selected.chatLogs,
    repGained,
    moneyGained,
    involvedRegular: selected.involvedRegular,
    equippedSkinUsed: equippedSkin?.name,
    skinStatBoost,
    giftedSkinId: selected.giftedSkinId
  };
}

/**
 * Random Discord community texting events pool for action_text_discord.
 * Generates 1-5 reputation and 5-10 money.
 * Includes Discovery Events for Dominic, Felix, and Adrian, and regular-specific events once discovered.
 */
export function generateDiscordEvent(state: GameState, randomFn = Math.random): EventResult {
  const repGained = getRandomInt(1, 5, randomFn);
  const moneyGained = getRandomInt(5, 10, randomFn);

  const personaName = state.personaName || 'Luna';
  const handle = state.accountName ? `@${state.accountName}` : '@anon';
  const archetype = state.personaType || 'soft';

  const ctx: EventContext = {
    personaName,
    handle,
    archetype,
    moneyGained,
    state
  };

  // Discovery path (high chance while any regular is still undiscovered)
  const discoveryEvents = getDiscordDiscoveryEvents(ctx);
  if (discoveryEvents.length > 0 && randomFn() < 0.65) {
    const disc = discoveryEvents[getRandomInt(0, discoveryEvents.length - 1, randomFn)];
    return {
      title: disc.title,
      narrative: disc.narrative,
      chatLogs: disc.chatLogs,
      repGained,
      moneyGained,
      newDiscovery: disc.targetRegular,
      involvedRegular: disc.targetRegular
    };
  }

  // Regular pool
  const events = [
    ...getDiscordBaseEvents(ctx),
    ...getDiscordOrbiterEvents(ctx),
    ...getDiscordPersonaEvents(ctx),
    ...getDiscordSkinEvents(ctx, randomFn)
  ];

  const selected = events[getRandomInt(0, events.length - 1, randomFn)];

  return {
    title: selected.title,
    narrative: selected.narrative,
    chatLogs: selected.chatLogs,
    repGained,
    moneyGained,
    involvedRegular: selected.involvedRegular,
    unlocksVoiceTraining: selected.unlocksVoiceTraining,
    unlocksWorkout: selected.unlocksWorkout,
    giftedSkinId: selected.giftedSkinId
  };
}
