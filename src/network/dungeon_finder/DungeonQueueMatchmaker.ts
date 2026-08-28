/**
 * DungeonQueueMatchmaker.ts & DeserterDebuffManager.ts
 * Cross-Server LFG Dungeon Finder, Holy Trinity Role Queues, and Dungeon Leaver Deserter Penalties.
 */

export type CombatRole = 'TANK' | 'HEALER' | 'DPS';

export interface QueuedPlayer {
  playerId: string;
  role: CombatRole;
  itemLevel: number;
  joinedQueueTime: number;
}

export class DungeonQueueMatchmaker {
  private queue: QueuedPlayer[] = [];

  public enqueuePlayer(playerId: string, role: CombatRole, ilvl: number): void {
    if (this.queue.some(p => p.playerId === playerId)) return;
    this.queue.push({ playerId, role, itemLevel: ilvl, joinedQueueTime: Date.now() });
  }

  public dequeuePlayer(playerId: string): void {
    this.queue = this.queue.filter(p => p.playerId !== playerId);
  }

  /** Attempts to form a standard 5-player dungeon party: 1 Tank, 1 Healer, 3 DPS */
  public matchParty(): { matched: boolean; party?: QueuedPlayer[] } {
    const tanks = this.queue.filter(p => p.role === 'TANK');
    const healers = this.queue.filter(p => p.role === 'HEALER');
    const dps = this.queue.filter(p => p.role === 'DPS');

    if (tanks.length >= 1 && healers.length >= 1 && dps.length >= 3) {
      const party = [tanks[0], healers[0], dps[0], dps[1], dps[2]];

      // Remove matched players from queue
      for (const p of party) {
        this.dequeuePlayer(p.playerId);
      }

      return { matched: true, party };
    }

    return { matched: false };
  }
}

export class DeserterDebuffManager {
  private deserters = new Map<string, number>(); // playerId -> expiry timestamp

  public applyDeserter(playerId: string, durationMinutes: number = 15): void {
    this.deserters.set(playerId, Date.now() + durationMinutes * 60 * 1000);
  }

  public hasDeserterPenalty(playerId: string): boolean {
    const expiry = this.deserters.get(playerId);
    if (!expiry) return false;

    if (Date.now() >= expiry) {
      this.deserters.delete(playerId);
      return false;
    }
    return true;
  }
}
