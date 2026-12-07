import { GameState } from '../../types/game';

/**
 * Shared helpers and types for random event generation.
 */

export function getRandomInt(min: number, max: number, randomFn = Math.random): number {
  return Math.floor(randomFn() * (max - min + 1)) + min;
}

export type EventChatLog = {
  sender: string;
  senderClass?: string;
  message: string;
};

export type GamingEventDef = {
  title: string;
  narrative: string;
  chatLogs: EventChatLog[];
  involvedRegular?: 'dominic' | 'felix' | 'adrian' | 'gomez';
  giftedSkinId?: string;
};

export type DiscordEventDef = {
  title: string;
  narrative: string;
  chatLogs: EventChatLog[];
  involvedRegular?: 'dominic' | 'felix' | 'adrian' | 'gomez';
  giftedSkinId?: string;
  unlocksVoiceTraining?: boolean;
  unlocksWorkout?: boolean;
  targetRegular?: 'dominic' | 'felix' | 'adrian';
};

export type EventContext = {
  personaName: string;
  handle: string;
  archetype: string;
  moneyGained: number;
  state: GameState;
};
