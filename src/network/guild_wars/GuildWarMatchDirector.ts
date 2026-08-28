/**
 * GuildWarMatchDirector.ts
 * 25v25 Guild vs Guild (GvG) Fortress Battlegrounds, Capture Points, and Victory Point Tickers.
 */

export class GuildWarMatchDirector {
  public guildAId: string;
  public guildBId: string;
  public scoreA: number = 0;
  public scoreB: number = 0;
  public targetScore: number = 2000;
  public nodesControlledByA: number = 0;
  public nodesControlledByB: number = 0;
  public isMatchOver: boolean = false;
  public winnerGuildId: string | null = null;

  constructor(guildA: string, guildB: string) {
    this.guildAId = guildA;
    this.guildBId = guildB;
  }

  public updateMatchTick(deltaTimeSec: number): void {
    if (this.isMatchOver) return;

    // Victory points tick based on captured stronghold nodes (10 pts/sec per node)
    this.scoreA += this.nodesControlledByA * 10 * deltaTimeSec;
    this.scoreB += this.nodesControlledByB * 10 * deltaTimeSec;

    if (this.scoreA >= this.targetScore) {
      this.isMatchOver = true;
      this.winnerGuildId = this.guildAId;
    } else if (this.scoreB >= this.targetScore) {
      this.isMatchOver = true;
      this.winnerGuildId = this.guildBId;
    }
  }
}
