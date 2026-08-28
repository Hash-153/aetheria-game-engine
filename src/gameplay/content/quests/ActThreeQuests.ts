/**
 * ActThreeQuests.ts & SideQuests.ts
 * Climactic Finale Questlines and Optional Bounty Board contracts.
 */

import { Quest } from '../../quest/Quest';

export class ActThreeQuests {
  public static readonly QUESTS: Quest[] = [
    new Quest('act3_q1_the_void_rift', 'Act III: Fractured Dimensions', 'Tear through the veil into the cosmic void to stop spacetime collapse.')
      .addObjective('obj_close_riftlets', 'Seal Void Rifts', 4)
      .addObjective('obj_slay_aberrations', 'Defeat Mind Reavers', 6),

    new Quest('act3_q2_the_final_singularity', 'Act III: The End of Time', 'Defeat the Cosmic Entity and seal the Void Sovereign for eternity.')
      .addObjective('obj_defeat_void_sovereign', 'Defeat the Void Sovereign', 1)
  ];
}

export class SideQuests {
  public static readonly QUESTS: Quest[] = [
    new Quest('bounty_dire_wolf_alpha', 'Bounty: The Shadowfang Alpha', 'Hunt down the ravenous alpha wolf terrorizing the merchant caravans.')
      .addObjective('obj_slay_alpha_wolf', 'Slay Shadowfang Alpha', 1),

    new Quest('relic_hunt_elven_locket', 'Relic: The Lost Moonstone', 'Locate the ancestral moonstone medallion dropped in the weeping marsh.')
      .addObjective('obj_find_moonstone', 'Recover Moonstone Medallion', 1),

    new Quest('bounty_bandit_camp', 'Bounty: Ironfang Bandit Stronghold', 'Clear out the outlaw fortress in the northern crags.')
      .addObjective('obj_slay_bandits', 'Defeat Outlaw Mercenaries', 12)
      .addObjective('obj_slay_bandit_chief', 'Defeat Bandit Chieftain', 1)
  ];
}
