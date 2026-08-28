/**
 * PartyGroup.ts & ReadyCheckSystem.ts
 * Multiplayer Party / Raid Management, Loot Distribution Rules, and Ready Checks.
 */

export enum LootMode {
  FREE_FOR_ALL,
  ROUND_ROBIN,
  NEED_BEFORE_GREED,
  MASTER_LOOTER
}

export interface PartyMember {
  id: string;
  name: string;
  level: number;
  role: 'TANK' | 'HEALER' | 'DPS';
  isLeader: boolean;
}

export class PartyGroup {
  public id: string;
  public members: PartyMember[] = [];
  public maxMembers: number;
  public lootMode: LootMode = LootMode.NEED_BEFORE_GREED;
  public roundRobinIndex: number = 0;

  constructor(id: string, leaderId: string, leaderName: string, maxMembers: number = 4) {
    this.id = id;
    this.maxMembers = maxMembers;
    this.members.push({
      id: leaderId,
      name: leaderName,
      level: 1,
      role: 'DPS',
      isLeader: true
    });
  }

  public addMember(member: PartyMember): boolean {
    if (this.members.length >= this.maxMembers || this.members.some(m => m.id === member.id)) {
      return false;
    }
    this.members.push(member);
    return true;
  }

  public removeMember(playerId: string): void {
    this.members = this.members.filter(m => m.id !== playerId);
  }

  /** Distributes XP evenly across all members with a party multiplier bonus */
  public distributeXP(baseXP: number): Map<string, number> {
    const xpPerMember = Math.round((baseXP * (1.0 + (this.members.length - 1) * 0.1)) / this.members.length);
    const result = new Map<string, number>();

    for (const m of this.members) {
      result.set(m.id, xpPerMember);
    }

    return result;
  }

  public getNextRoundRobinMember(): PartyMember {
    const member = this.members[this.roundRobinIndex % this.members.length];
    this.roundRobinIndex++;
    return member;
  }
}

export class ReadyCheckSystem {
  public isPending: boolean = false;
  public responses = new Map<string, boolean>();
  public timeoutMs: number = 30000;
  public startedAt: number = 0;

  public startCheck(memberIds: string[]): void {
    this.isPending = true;
    this.responses.clear();
    this.startedAt = Date.now();
    for (const id of memberIds) {
      this.responses.set(id, false);
    }
  }

  public submitResponse(playerId: string, isReady: boolean): void {
    if (this.responses.has(playerId)) {
      this.responses.set(playerId, isReady);
    }
  }

  public areAllReady(): boolean {
    for (const ready of this.responses.values()) {
      if (!ready) return false;
    }
    return true;
  }
}
