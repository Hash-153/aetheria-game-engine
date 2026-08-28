/**
 * GuildManager.ts & GuildBank.ts
 * Multiplayer Clan/Guild Hierarchy, Permission Matrices, and Shared Vault Stash.
 */

import { ItemDefinition } from '../../gameplay/inventory/Item';

export enum GuildRank {
  INITIATE = 0,
  MEMBER = 1,
  VETERAN = 2,
  OFFICER = 3,
  GUILD_MASTER = 4
}

export interface GuildMember {
  playerId: string;
  name: string;
  rank: GuildRank;
  joinedAt: number;
  contributionPoints: number;
}

export class GuildManager {
  public id: string;
  public name: string;
  public tag: string;
  public members: GuildMember[] = [];
  public level: number = 1;
  public experience: number = 0;

  constructor(id: string, name: string, tag: string, masterId: string, masterName: string) {
    this.id = id;
    this.name = name;
    this.tag = tag;
    this.members.push({
      playerId: masterId,
      name: masterName,
      rank: GuildRank.GUILD_MASTER,
      joinedAt: Date.now(),
      contributionPoints: 0
    });
  }

  public addMember(playerId: string, name: string): boolean {
    if (this.members.some(m => m.playerId === playerId)) return false;
    this.members.push({
      playerId,
      name,
      rank: GuildRank.INITIATE,
      joinedAt: Date.now(),
      contributionPoints: 0
    });
    return true;
  }

  public promoteMember(requesterId: string, targetId: string): boolean {
    const requester = this.members.find(m => m.playerId === requesterId);
    const target = this.members.find(m => m.playerId === targetId);

    if (!requester || !target || requester.rank <= target.rank || requester.rank < GuildRank.OFFICER) {
      return false;
    }

    if (target.rank < GuildRank.OFFICER) {
      target.rank++;
      return true;
    }
    return false;
  }

  public getPerks(): { xpBonusPct: number; goldBonusPct: number } {
    return {
      xpBonusPct: this.level * 2, // 2% per guild level
      goldBonusPct: this.level * 3
    };
  }
}

export interface BankLog {
  playerId: string;
  playerName: string;
  action: 'DEPOSIT' | 'WITHDRAW';
  itemName: string;
  quantity: number;
  timestamp: number;
}

export class GuildBank {
  public items: Array<{ item: ItemDefinition; quantity: number }> = [];
  public gold: number = 0;
  public logs: BankLog[] = [];

  public depositItem(member: GuildMember, item: ItemDefinition, qty: number): void {
    const existing = this.items.find(i => i.item.id === item.id);
    if (existing) {
      existing.quantity += qty;
    } else {
      this.items.push({ item, quantity: qty });
    }

    this.logs.push({
      playerId: member.playerId,
      playerName: member.name,
      action: 'DEPOSIT',
      itemName: item.name,
      quantity: qty,
      timestamp: Date.now()
    });
  }

  public withdrawItem(member: GuildMember, itemId: string, qty: number): ItemDefinition | null {
    // Only Veterans and above can withdraw
    if (member.rank < GuildRank.VETERAN) return null;

    const existing = this.items.find(i => i.item.id === itemId);
    if (!existing || existing.quantity < qty) return null;

    existing.quantity -= qty;
    if (existing.quantity <= 0) {
      this.items = this.items.filter(i => i.item.id !== itemId);
    }

    this.logs.push({
      playerId: member.playerId,
      playerName: member.name,
      action: 'WITHDRAW',
      itemName: existing.item.name,
      quantity: qty,
      timestamp: Date.now()
    });

    return existing.item;
  }
}
