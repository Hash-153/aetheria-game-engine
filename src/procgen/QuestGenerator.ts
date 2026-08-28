/**
 * QuestGenerator.ts
 * Dynamic procedural bounty, slaying, and relic-hunting quest generator.
 */

import { MathUtils } from '../core/math/MathUtils';

export interface ProceduralQuest {
  id: string;
  title: string;
  description: string;
  targetType: 'kill' | 'collect' | 'explore';
  targetName: string;
  targetCount: number;
  currentCount: number;
  rewardGold: number;
  rewardXP: number;
  isCompleted: boolean;
}

export class QuestGenerator {
  private static monsterTypes = ['Shadow Ghoul', 'Void Stalker', 'Abyssal Wraith', 'Corrupted Knight', 'Goblin Scout'];
  private static relicTypes = ['Ancient Rune', 'Glowing Crystal', 'Bloodstone', 'Astral Shard', 'Void Essence'];

  public static generateQuest(playerLevel: number = 1): ProceduralQuest {
    const isKill = Math.random() > 0.4;
    const targetType = isKill ? 'kill' : 'collect';
    const targetName = isKill
      ? this.monsterTypes[Math.floor(Math.random() * this.monsterTypes.length)]
      : this.relicTypes[Math.floor(Math.random() * this.relicTypes.length)];

    const targetCount = MathUtils.randomInt(3, 8);
    const rewardGold = playerLevel * 50 + targetCount * 20;
    const rewardXP = playerLevel * 100 + targetCount * 40;

    const title = isKill ? `Bounty: Cull the ${targetName}s` : `Relic Hunt: Retrieve ${targetName}s`;
    const description = isKill
      ? `The dungeon is infested with ${targetName}s. Slay ${targetCount} of them to claim your bounty.`
      : `An ancient artifact broker seeks ${targetCount} ${targetName}s scattered in the ruins.`;

    return {
      id: `quest_${Date.now()}_${MathUtils.randomInt(100, 999)}`,
      title,
      description,
      targetType,
      targetName,
      targetCount,
      currentCount: 0,
      rewardGold,
      rewardXP,
      isCompleted: false
    };
  }
}
