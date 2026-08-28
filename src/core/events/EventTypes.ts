/**
 * EventTypes.ts
 * Type definitions for core engine and gameplay events.
 */

export interface EngineEventMap {
  'engine:start': void;
  'engine:stop': void;
  'engine:pause': void;
  'engine:resume': void;
  'scene:change': { sceneName: string; prevSceneName?: string };
  'window:resize': { width: number; height: number };
  'player:damage': { amount: number; source: string; isCrit: boolean };
  'player:heal': { amount: number };
  'player:levelup': { newLevel: number; skillPoints: number };
  'player:death': { reason: string };
  'enemy:death': { enemyId: number; xpReward: number; lootTableId: string };
  'boss:phase_change': { bossId: number; newPhase: number };
  'inventory:item_added': { itemId: string; quantity: number };
  'inventory:item_removed': { itemId: string; quantity: number };
  'quest:started': { questId: string };
  'quest:completed': { questId: string; rewardXp: number; rewardGold: number };
  'quest:objective_progress': { questId: string; objectiveId: string; current: number; total: number };
  'audio:play_sfx': { name: string; volume?: number; pitch?: number };
  'audio:play_music': { trackName: string; fadeDuration?: number };
}
