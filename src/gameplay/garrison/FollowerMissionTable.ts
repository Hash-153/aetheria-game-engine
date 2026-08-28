/**
 * FollowerMissionTable.ts
 * Follower Champions, Mission Success & Threat Counter Matrix
 * Production stronghold management, follower mission dispatching, and garrison defenses.
 */

export interface FollowerChampion {
  id: string;
  name: string;
  level: number;
  itemLevel: number;
  counters: string[];
  isAvailable: boolean;
}

export interface GarrisonMission {
  id: string;
  title: string;
  durationSeconds: number;
  requiredThreats: string[];
  baseSuccessRate: number;
  rewardGold: number;
  rewardExp: number;
}

export class FollowerMissionTable {
  public followers: FollowerChampion[] = [];
  public activeMissions: GarrisonMission[] = [];

  constructor() {
    this.seedGarrison();
  }

  private seedGarrison(): void {
    for (let i = 1; i <= 10; i++) {
      this.followers.push({
        id: 'follower_' + i,
        name: 'Champion Knight ' + i,
        level: 60,
        itemLevel: 450 + (i * 5),
        counters: ['Magic Hazard', 'Minion Swarm', 'Massive Damage'],
        isAvailable: true
      });
    }
  }

  public calculateMissionSuccess(mission: GarrisonMission, assignedFollowerIds: string[]): number {
    let success = mission.baseSuccessRate;
    for (const id of assignedFollowerIds) {
      const f = this.followers.find(fol => fol.id === id);
      if (f) {
        success += 0.25;
        for (const t of mission.requiredThreats) {
          if (f.counters.includes(t)) success += 0.20;
        }
      }
    }
    return Math.min(1.0, success);
  }
}
