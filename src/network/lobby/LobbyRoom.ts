/**
 * LobbyRoom.ts & Matchmaker.ts
 * Multiplayer Lobby Room Management and MMR / ELO Matchmaking Engine.
 */

export interface LobbyPlayer {
  id: string;
  name: string;
  mmr: number;
  ping: number;
  isReady: boolean;
  team: 1 | 2;
}

export class LobbyRoom {
  public id: string;
  public name: string;
  public maxPlayers: number;
  public players: LobbyPlayer[] = [];
  public selectedMap: string = 'map_valen_arena';
  public isStarted: boolean = false;

  constructor(id: string, name: string, maxPlayers: number = 8) {
    this.id = id;
    this.name = name;
    this.maxPlayers = maxPlayers;
  }

  public addPlayer(player: LobbyPlayer): boolean {
    if (this.players.length >= this.maxPlayers) return false;
    this.players.push(player);
    return true;
  }

  public removePlayer(playerId: string): void {
    this.players = this.players.filter(p => p.id !== playerId);
  }

  public setReady(playerId: string, ready: boolean): void {
    const p = this.players.find(pl => pl.id === playerId);
    if (p) p.isReady = ready;
  }

  public areAllReady(): boolean {
    return this.players.length >= 2 && this.players.every(p => p.isReady);
  }
}

export class Matchmaker {
  /** Calculates new ELO rating after match outcome (1 = win, 0 = loss) */
  public static calculateElo(currentElo: number, opponentElo: number, score: 1 | 0, kFactor: number = 32): number {
    const expected = 1 / (1 + Math.pow(10, (opponentElo - currentElo) / 400));
    return Math.round(currentElo + kFactor * (score - expected));
  }

  /** Balances players across two teams to minimize total MMR variance */
  public static balanceTeams(players: LobbyPlayer[]): { team1: LobbyPlayer[]; team2: LobbyPlayer[] } {
    const sorted = [...players].sort((a, b) => b.mmr - a.mmr);
    const team1: LobbyPlayer[] = [];
    const team2: LobbyPlayer[] = [];
    let mmr1 = 0;
    let mmr2 = 0;

    for (const p of sorted) {
      if (mmr1 <= mmr2) {
        team1.push(p);
        p.team = 1;
        mmr1 += p.mmr;
      } else {
        team2.push(p);
        p.team = 2;
        mmr2 += p.mmr;
      }
    }

    return { team1, team2 };
  }
}
