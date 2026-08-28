/**
 * ProceduralBountyGenerator.ts & DynamicDialogueGenerator.ts
 * Procedural Bounty Hunting contract generation and Contextual Reactive NPC Dialogue synthesis.
 */

import { Quest } from '../../gameplay/quest/Quest';
import { MathUtils } from '../../core/math/MathUtils';

export interface BountyTarget {
  name: string;
  monsterType: string;
  locationName: string;
  level: number;
}

export class ProceduralBountyGenerator {
  private static prefixes = ['Bloodthirsty', 'Dread', 'Ancient', 'Corrupted', 'Savage', 'Frenzied'];
  private static names = ['Gorgok', 'Valok', 'Malakor', 'Searingfang', 'Shadowstalker', 'Bonecrusher'];
  private static locations = ['the Sunken Catacombs', 'the Molten Chasm', 'the Frostbite Peaks', 'the Gloom Mire'];

  public static generateBounty(playerLevel: number): { quest: Quest; bounty: BountyTarget } {
    const prefix = this.prefixes[MathUtils.randomInt(0, this.prefixes.length - 1)];
    const name = this.names[MathUtils.randomInt(0, this.names.length - 1)];
    const location = this.locations[MathUtils.randomInt(0, this.locations.length - 1)];
    const targetName = `${prefix} ${name}`;

    const bounty: BountyTarget = {
      name: targetName,
      monsterType: 'bst_dire_wolf',
      locationName: location,
      level: playerLevel + MathUtils.randomInt(0, 2)
    };

    const quest = new Quest(
      `bounty_${Date.now()}`,
      `Wanted: ${targetName}`,
      `A dangerous outlaw ${targetName} has been spotted near ${location}. Hunt down and eliminate the threat.`
    ).addObjective('obj_kill_bounty', `Defeat ${targetName}`, 1);

    quest.rewardGold = bounty.level * 80;
    quest.rewardXP = bounty.level * 150;

    return { quest, bounty };
  }
}

export class DynamicDialogueGenerator {
  public static getGreeting(playerClass: string, moralAlignment: number): string {
    if (moralAlignment < -50) {
      return `Watch your step around here... your dark reputation precedes you, ${playerClass}.`;
    }
    if (moralAlignment > 50) {
      return `May the celestial light guide your path, honorable ${playerClass}!`;
    }
    return `Greetings, traveler. Safe journey in these dangerous lands.`;
  }
}
