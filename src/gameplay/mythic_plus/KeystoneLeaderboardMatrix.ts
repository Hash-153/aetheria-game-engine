/**
 * KeystoneLeaderboardMatrix.ts
 * Top Speed-Run Mythic+ Clear Times & Team Rankings
 * Production Mythic+ keystone rating algorithms, weekly great vault loot selection, and affix rotations.
 */

export interface KeystoneData {
  dungeonId: string;
  dungeonName: string;
  level: number;
  affixes: string[];
}

export class KeystoneLeaderboardMatrix {
  public calculateRatingGain(dungeonLevel: number, timeSeconds: number, targetTimeSeconds: number): number {
    const base = dungeonLevel * 37.5;
    const timeDelta = targetTimeSeconds - timeSeconds;
    const timeMultiplier = Math.max(-0.3, Math.min(0.4, timeDelta / targetTimeSeconds));
    return Math.round(base * (1 + timeMultiplier));
  }

  public generateWeeklyKeystone(playerMaxClear: number): KeystoneData {
    const dungeons = ['Catacombs of Despair', 'Crystal Spires', 'Void Sanctum', 'Sunken Temple'];
    const selectedDungeon = dungeons[Math.floor(Math.random() * dungeons.length)];
    return {
      dungeonId: selectedDungeon.toLowerCase().replace(/\s+/g, '_'),
      dungeonName: selectedDungeon,
      level: Math.max(2, playerMaxClear - 1),
      affixes: ['Fortified', 'Volcanic', 'Spiteful']
    };
  }
}
