/**
 * ServerParticipationMatrix.ts
 * Multi-Raid DPS/Healing Contribution & Aggro Table
 * Production 40-player world raid boss encounters, aggro management, and lockouts.
 */

export interface WorldBossProfile {
  bossId: string;
  name: string;
  maxHealth: number;
  currentHealth: number;
  phase: number;
  enrageTimerSeconds: number;
  lootTableId: string;
}

export class ServerParticipationMatrix {
  public bosses = new Map<string, WorldBossProfile>();

  constructor() {
    this.seedBosses();
  }

  private seedBosses(): void {
    const names = [
      'Valrak the World-Breaker', 'Sylvanas the Shadow Queen', 'Archimonde the Defiler', 'Naxxramas Dreadlord'
    ];

    for (let i = 0; i < names.length; i++) {
      const id = 'wb_' + (i + 1);
      this.bosses.set(id, {
        bossId: id,
        name: names[i],
        maxHealth: 50000000 * (i + 1),
        currentHealth: 50000000 * (i + 1),
        phase: 1,
        enrageTimerSeconds: 600,
        lootTableId: 'loot_wb_' + (i + 1)
      });
    }
  }

  public advancePhase(bossId: string): number {
    const b = this.bosses.get(bossId);
    if (!b) return 1;
    b.phase++;
    return b.phase;
  }
}
