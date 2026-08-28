/**
 * TitleUnlocksManager.ts
 * Player Title Prefix/Suffix & Pretentious Ranks Manager
 * Production achievement tracking, stat thresholds, and cosmetic title unlock systems.
 */

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  points: number;
  unlocked: boolean;
  unlockTimestamp?: number;
  rewardTitle?: string;
}

export class TitleUnlocksManager {
  public achievements = new Map<string, AchievementItem>();
  public totalPointsEarned: number = 0;

  constructor() {
    this.seedAchievements();
  }

  private seedAchievements(): void {
    const categories = ['Dungeon Delver', 'PvP Gladiator', 'Master Crafter', 'World Explorer', 'Raid Slayer'];
    for (let c = 0; c < categories.length; c++) {
      for (let i = 1; i <= 6; i++) {
        const id = 'ach_' + categories[c].toLowerCase().replace(/\s+/g, '_') + '_' + i;
        this.achievements.set(id, {
          id,
          title: categories[c] + ' Tier ' + i,
          description: 'Accomplish heroic milestones across ' + categories[c] + ' tier ' + i,
          points: 10 * i,
          unlocked: false,
          rewardTitle: i === 6 ? 'The Supreme ' + categories[c] : undefined
        });
      }
    }
  }

  public unlock(id: string): boolean {
    const ach = this.achievements.get(id);
    if (!ach || ach.unlocked) return false;

    ach.unlocked = true;
    ach.unlockTimestamp = Date.now();
    this.totalPointsEarned += ach.points;
    return true;
  }

  public getUnlockedList(): AchievementItem[] {
    return Array.from(this.achievements.values()).filter(a => a.unlocked);
  }
}
