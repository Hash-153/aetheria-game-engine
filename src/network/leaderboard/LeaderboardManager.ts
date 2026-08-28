/**
 * LeaderboardManager.ts & CombatReplayRecorder.ts
 * Seasonal Competitive Ranking Ladders and Deterministic Match Replay Recording.
 */

import { FrameInput } from '../rollback/InputRingBuffer';

export enum RankTier {
  BRONZE = 'Bronze',
  SILVER = 'Silver',
  GOLD = 'Gold',
  PLATINUM = 'Platinum',
  DIAMOND = 'Diamond',
  MASTER = 'Master',
  GRANDMASTER = 'Grandmaster'
}

export interface LeaderboardEntry {
  playerId: string;
  playerName: string;
  rating: number;
  rank: number;
  tier: RankTier;
  wins: number;
  losses: number;
}

export class LeaderboardManager {
  private entries: LeaderboardEntry[] = [];

  public updatePlayer(id: string, name: string, rating: number, wins: number, losses: number): void {
    const existing = this.entries.find(e => e.playerId === id);
    let tier = RankTier.BRONZE;
    if (rating >= 2400) tier = RankTier.GRANDMASTER;
    else if (rating >= 2100) tier = RankTier.MASTER;
    else if (rating >= 1800) tier = RankTier.DIAMOND;
    else if (rating >= 1500) tier = RankTier.PLATINUM;
    else if (rating >= 1200) tier = RankTier.GOLD;
    else if (rating >= 900) tier = RankTier.SILVER;

    if (existing) {
      existing.rating = rating;
      existing.tier = tier;
      existing.wins = wins;
      existing.losses = losses;
    } else {
      this.entries.push({ playerId: id, playerName: name, rating, rank: 0, tier, wins, losses });
    }

    this.recalculateRanks();
  }

  private recalculateRanks(): void {
    this.entries.sort((a, b) => b.rating - a.rating);
    for (let i = 0; i < this.entries.length; i++) {
      this.entries[i].rank = i + 1;
    }
  }

  public getPage(pageNumber: number, pageSize: number = 10): LeaderboardEntry[] {
    const start = (pageNumber - 1) * pageSize;
    return this.entries.slice(start, start + pageSize);
  }
}

export interface ReplayRecording {
  matchId: string;
  mapId: string;
  initialRandomSeed: number;
  playerInputs: Map<string, FrameInput[]>;
}

export class CombatReplayRecorder {
  public recording: ReplayRecording;

  constructor(matchId: string, mapId: string, seed: number) {
    this.recording = {
      matchId,
      mapId,
      initialRandomSeed: seed,
      playerInputs: new Map()
    };
  }

  public recordFrame(playerId: string, input: FrameInput): void {
    if (!this.recording.playerInputs.has(playerId)) {
      this.recording.playerInputs.set(playerId, []);
    }
    this.recording.playerInputs.get(playerId)!.push(input);
  }
}
