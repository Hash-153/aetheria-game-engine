/**
 * AchievementDefinition.ts & AchievementTracker.ts
 * In-game Achievement System tracking Milestones, Combat Feats, and Secrets.
 */

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: 'Combat' | 'Exploration' | 'Crafting' | 'Lore' | 'Mastery';
  targetValue: number;
  icon: string;
  points: number;
}

export class AchievementDatabase {
  public static readonly ACHIEVEMENTS: Achievement[] = [
    {
      id: 'ach_first_blood',
      name: 'First Blood',
      description: 'Defeat your first enemy in combat.',
      category: 'Combat',
      targetValue: 1,
      icon: '🩸',
      points: 10
    },
    {
      id: 'ach_slayer_100',
      name: 'Centurion Slayer',
      description: 'Defeat 100 dungeon fiends.',
      category: 'Combat',
      targetValue: 100,
      icon: '⚔️',
      points: 25
    },
    {
      id: 'ach_gold_hoarder',
      name: 'Dragon’s Hoard',
      description: 'Accumulate 10,000 gold pieces.',
      category: 'Mastery',
      targetValue: 10000,
      icon: '💰',
      points: 50
    },
    {
      id: 'ach_master_alchemist',
      name: 'Grand Apothecary',
      description: 'Successfully brew 50 alchemical potions.',
      category: 'Crafting',
      targetValue: 50,
      icon: '🧪',
      points: 30
    }
  ];
}

export class AchievementTracker {
  public progress = new Map<string, number>();
  public unlocked = new Set<string>();

  public addProgress(achievementId: string, amount: number = 1): boolean {
    const ach = AchievementDatabase.ACHIEVEMENTS.find(a => a.id === achievementId);
    if (!ach || this.unlocked.has(achievementId)) return false;

    const current = (this.progress.get(achievementId) || 0) + amount;
    this.progress.set(achievementId, current);

    if (current >= ach.targetValue) {
      this.unlocked.add(achievementId);
      return true; // Newly unlocked!
    }

    return false;
  }
}
