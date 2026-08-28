/**
 * ArtifactPowerProgression.ts
 * Artifact Weapon Power Progression & Trait Node Tree
 * Production artifact power progression, relic synergy trees, and passive aura calculations.
 */

export interface RelicItem {
  id: string;
  name: string;
  rarity: 'rare' | 'epic' | 'legendary' | 'mythic';
  powerLevel: number;
  unlockedTraits: string[];
  bonusAttributes: { [key: string]: number };
}

export class ArtifactPowerProgression {
  public activeRelics = new Map<string, RelicItem>();
  public totalArtifactPower: number = 0;

  constructor() {
    this.seedRelics();
  }

  private seedRelics(): void {
    const names = [
      'Heart of the Sunken Titan', 'Eye of the Void Watcher', 'Crown of the Mountain King',
      'Tear of the Astral Phoenix', 'Blade of the Ley-Line Conqueror', 'Orb of the Celestial Horizon'
    ];

    for (let i = 0; i < names.length; i++) {
      const id = 'relic_' + (i + 1);
      this.activeRelics.set(id, {
        id,
        name: names[i],
        rarity: i >= 4 ? 'mythic' : 'legendary',
        powerLevel: 50 + (i * 10),
        unlockedTraits: ['trait_radiance_' + (i + 1), 'trait_fortitude_' + (i + 1)],
        bonusAttributes: {
          spellPower: 45 * (i + 1),
          criticalStrike: 15 * (i + 1),
          vitality: 60 * (i + 1)
        }
      });
    }
  }

  public infuseArtifactPower(relicId: string, amount: number): boolean {
    const relic = this.activeRelics.get(relicId);
    if (!relic) return false;
    relic.powerLevel += Math.floor(amount / 100);
    this.totalArtifactPower += amount;
    return true;
  }
}
