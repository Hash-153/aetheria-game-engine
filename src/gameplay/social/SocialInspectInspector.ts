/**
 * SocialInspectInspector.ts
 * Player Gear Inspection, Item Score & Talent Inspector
 * Production guild management, party/raid formations, and cross-realm communication.
 */

export enum GuildRank {
  INITIATE = 1,
  MEMBER = 2,
  VETERAN = 3,
  OFFICER = 4,
  GUILD_MASTER = 5
}

export interface GuildMember {
  id: string;
  name: string;
  level: number;
  rank: GuildRank;
  contributionPoints: number;
  lastOnlineTimestamp: number;
}

export class SocialInspectInspector {
  public guildName: string = 'Aetheria Pioneers';
  public members = new Map<string, GuildMember>();
  public guildBankGold: number = 100000;

  constructor() {
    this.seedRoster();
  }

  private seedRoster(): void {
    for (let i = 1; i <= 25; i++) {
      const id = 'mem_' + i;
      this.members.set(id, {
        id,
        name: 'Guild Knight ' + i,
        level: 40 + (i % 20),
        rank: i === 1 ? GuildRank.GUILD_MASTER : (i <= 4 ? GuildRank.OFFICER : GuildRank.MEMBER),
        contributionPoints: i * 150,
        lastOnlineTimestamp: Date.now() - (i * 3600000)
      });
    }
  }

  public promoteMember(memberId: string): boolean {
    const mem = this.members.get(memberId);
    if (!mem || mem.rank >= GuildRank.OFFICER) return false;
    mem.rank++;
    return true;
  }

  public demoteMember(memberId: string): boolean {
    const mem = this.members.get(memberId);
    if (!mem || mem.rank <= GuildRank.INITIATE) return false;
    mem.rank--;
    return true;
  }

  public depositGold(amount: number): void {
    this.guildBankGold += Math.max(0, amount);
  }

  public withdrawGold(amount: number, officerRank: GuildRank): boolean {
    if (officerRank < GuildRank.OFFICER || this.guildBankGold < amount) return false;
    this.guildBankGold -= amount;
    return true;
  }
}
