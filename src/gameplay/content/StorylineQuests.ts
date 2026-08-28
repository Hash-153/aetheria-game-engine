/**
 * StorylineQuests.ts
 * Narrative campaign quests across the 3 main Storyline Acts.
 */

import { Quest } from '../quest/Quest';

export class StorylineQuests {
  public static getActOneQuests(): Quest[] {
    const q1 = new Quest(
      'act1_01_awakening',
      'Act I: Awakening in the Catacombs',
      'The dimensional ward has collapsed. Fight your way through the animated skeleton sentinels and find Elder Raymond.'
    )
      .addObjective('obj_cull_skeletons', 'Defeat Skeleton Scouts', 5)
      .addObjective('obj_reach_sanctum', 'Reach the Inner Sanctum Door', 1);
    q1.rewardGold = 100;
    q1.rewardXP = 250;

    const q2 = new Quest(
      'act1_02_cleansing_flame',
      'Act I: Cleansing the Crypt Core',
      'Purge the necrotic corruption infesting the tomb font to restore celestial light.'
    )
      .addObjective('obj_slay_ghouls', 'Slay Crypt Ghouls', 8)
      .addObjective('obj_defeat_lich', 'Defeat the Lich Archon', 1);
    q2.rewardGold = 350;
    q2.rewardXP = 800;

    return [q1, q2];
  }

  public static getActTwoQuests(): Quest[] {
    const q3 = new Quest(
      'act2_01_brimstone_pass',
      'Act II: The Molten Caldera',
      'Descend into the volcanic fissures to acquire the Primordial Flame Keystone from the Pit Flamelord.'
    )
      .addObjective('obj_quench_fiends', 'Exterminate Infernal Imps', 12)
      .addObjective('obj_defeat_flamelord', 'Defeat Pit Flamelord', 1);
    q3.rewardGold = 800;
    q3.rewardXP = 2000;

    return [q3];
  }
}
