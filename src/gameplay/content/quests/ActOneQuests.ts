/**
 * ActOneQuests.ts & ActTwoQuests.ts
 * Deep narrative quest chains with multi-stage objectives, rewards, and unlock triggers.
 */

import { Quest } from '../../quest/Quest';

export class ActOneQuests {
  public static readonly QUESTS: Quest[] = [
    new Quest('act1_q1_catacombs_escape', 'Act I: Escape the Crypt of Valen', 'Survive the undead awakening and reach the surface.')
      .addObjective('obj_slay_skeletons', 'Slay Skeleton Sentinels', 6)
      .addObjective('obj_reach_portal', 'Activate Surface Stone Portal', 1),

    new Quest('act1_q2_village_in_ashes', 'Act I: The Burning Outpost', 'Extinguish blazing farmsteads and rescue trapped villagers.')
      .addObjective('obj_rescue_villagers', 'Rescue Trapped Villagers', 4)
      .addObjective('obj_slay_raiders', 'Defeat Crypt Raiders', 8),

    new Quest('act1_q3_the_ancient_sigil', 'Act I: The Lost Celestial Ward', 'Retrieve the broken keystone fragment from the subterranean font.')
      .addObjective('obj_find_keystone', 'Acquire Keyston Fragment Alpha', 1)
      .addObjective('obj_defeat_warden', 'Defeat Tomb Warden', 1)
  ];
}

export class ActTwoQuests {
  public static readonly QUESTS: Quest[] = [
    new Quest('act2_q1_into_the_inferno', 'Act II: The Molten Fissure', 'Cross the magma lakes to reach the Obsidian Fortress.')
      .addObjective('obj_slay_fire_drakes', 'Slay Crimson Fire Drakes', 5)
      .addObjective('obj_forge_bridge', 'Activate Basalt Bridge Mechanism', 1),

    new Quest('act2_q2_heart_of_flame', 'Act II: The Primordial Furnace', 'Extinguish the unholy hellfire powering the demon gates.')
      .addObjective('obj_quench_crucibles', 'Quench Hellfire Crucibles', 3)
      .addObjective('obj_defeat_azgoth', 'Defeat Azgoth the Worldburner', 1)
  ];
}
