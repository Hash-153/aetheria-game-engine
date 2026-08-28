/**
 * NavalFleetAndCombat.test.ts & GuildAndClanSystem.test.ts
 * Tests for Naval Ships, Broadside Cannons, Guild rank promotions, and Guild Bank deposits/withdrawals.
 */

import { NavalVesselGenerator, NavalCombatMechanics, ShipClass } from '../src/procgen/naval/NavalVesselGenerator';
import { GuildManager, GuildBank, GuildRank, GuildMember } from '../src/network/guilds/GuildManager';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runNavalAndGuildTests(): void {
  console.log('--- Running Naval Combat & Guild System Tests ---');

  // 1. Naval Vessel Blueprint Test
  const galleon = NavalVesselGenerator.getBlueprint(ShipClass.GALLEON);
  Assert.isTrue(galleon.length === 50.0 && galleon.cannonCountPerSide === 16, 'Galleon blueprint parameters mismatch');

  // 2. Broadside Cannon Fire Test
  const balls = NavalCombatMechanics.fireBroadside(new Vector3(0, 0, 0), new Vector3(1, 0, 0), 8, 'STARBOARD', 100.0);
  Assert.isTrue(balls.length === 8, 'Broadside cannon shot count mismatch');
  Assert.isTrue(balls[0].velocity.x > 50, 'Broadside velocity vector direction mismatch');

  // 3. Guild Hierarchy & Promotion Test
  const guild = new GuildManager('g_01', 'Knights of the Round', 'KOTR', 'p_master', 'Arthur');
  Assert.isTrue(guild.members.length === 1 && guild.members[0].rank === GuildRank.GUILD_MASTER, 'Guild Master initialization failed');

  guild.addMember('p_lancelot', 'Lancelot');
  const lance = guild.members.find(m => m.playerId === 'p_lancelot')!;
  Assert.isTrue(lance.rank === GuildRank.INITIATE, 'New member should be Initiate');

  const promoteOk = guild.promoteMember('p_master', 'p_lancelot');
  Assert.isTrue(promoteOk && lance.rank === GuildRank.MEMBER, 'Guild master promotion of initiate failed');

  // 4. Guild Bank Permissions Test
  const bank = new GuildBank();
  const testArmor = { id: 'test_cuirass', name: 'Knight Cuirass', description: '', category: 1, rarity: 'Rare' as any, maxStack: 1, buyPrice: 100, sellPrice: 50, icon: '🛡️' };

  bank.depositItem(lance, testArmor, 1);
  Assert.isTrue(bank.items.length === 1, 'Guild bank deposit failed');

  // Initiate/Member cannot withdraw
  const withdrawDenied = bank.withdrawItem(lance, 'test_cuirass', 1);
  Assert.isTrue(withdrawDenied === null, 'Member below Veteran was able to withdraw from bank');

  // Promote to Veteran and withdraw
  lance.rank = GuildRank.VETERAN;
  const withdrawOk = bank.withdrawItem(lance, 'test_cuirass', 1);
  Assert.isTrue(withdrawOk !== null && bank.items.length === 0, 'Veteran withdrawal failed');

  console.log('✓ All Naval Combat & Guild System tests passed successfully.');
}
