/**
 * QuestDatabase.ts
 * Main storyline and side quest definitions.
 */

import { Quest } from './Quest';

export class QuestDatabase {
  public static getMainQuestLine(): Quest[] {
    const q1 = new Quest(
      'main_01',
      'Awakening in the Void',
      'Escape the crumbling sanctum and defeat the void wardens.'
    )
      .addObjective('obj_kill_wardens', 'Defeat Void Wardens', 3)
      .addObjective('obj_find_portal', 'Locate the Exit Rift', 1);
    q1.rewardGold = 150;
    q1.rewardXP = 300;

    const q2 = new Quest(
      'main_02',
      'The Shattered Keystone',
      'Retrieve the 3 elemental keystones from the dungeon depths.'
    )
      .addObjective('obj_fire_keystone', 'Find the Flame Keystone', 1)
      .addObjective('obj_frost_keystone', 'Find the Frost Keystone', 1)
      .addObjective('obj_storm_keystone', 'Find the Storm Keystone', 1);
    q2.rewardGold = 350;
    q2.rewardXP = 800;

    return [q1, q2];
  }
}
