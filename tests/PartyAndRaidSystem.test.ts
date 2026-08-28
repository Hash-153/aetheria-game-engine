/**
 * PartyAndRaidSystem.test.ts
 * Tests for Multiplayer Party formation, XP distribution bonuses, and Raid Ready Checks.
 */

import { PartyGroup, ReadyCheckSystem, LootMode } from '../src/network/party/PartyGroup';
import { Assert } from '../src/core/diagnostics/Assert';

export function runPartyAndRaidTests(): void {
  console.log('--- Running Party & Raid System Tests ---');

  // 1. Party Group Formation Test
  const party = new PartyGroup('p_001', 'leader1', 'Hero');
  Assert.isTrue(party.members.length === 1 && party.members[0].isLeader, 'Party leader initialization failed');

  const addM1 = party.addMember({ id: 'm1', name: 'Mage', level: 10, role: 'DPS', isLeader: false });
  const addM2 = party.addMember({ id: 'm2', name: 'Priest', level: 10, role: 'HEALER', isLeader: false });
  Assert.isTrue(addM1 && addM2 && party.members.length === 3, 'Adding party members failed');

  // 2. Party XP Distribution Test (3 members = +20% bonus total = 120 XP -> 40 each)
  const xpMap = party.distributeXP(100);
  Assert.isTrue(xpMap.get('leader1') === 40, 'Party XP distribution bonus calculation failed');

  // 3. Round Robin Loot Assignment Test
  const r1 = party.getNextRoundRobinMember();
  const r2 = party.getNextRoundRobinMember();
  const r3 = party.getNextRoundRobinMember();
  const r4 = party.getNextRoundRobinMember();
  Assert.isTrue(r1.id === 'leader1' && r2.id === 'm1' && r3.id === 'm2' && r4.id === 'leader1', 'Round Robin cyclical distribution failed');

  // 4. Raid Ready Check System Test
  const rc = new ReadyCheckSystem();
  rc.startCheck(['leader1', 'm1', 'm2']);
  Assert.isTrue(!rc.areAllReady(), 'Ready check should not pass before responses');

  rc.submitResponse('leader1', true);
  rc.submitResponse('m1', true);
  Assert.isTrue(!rc.areAllReady(), 'Ready check should not pass with 1 member pending');

  rc.submitResponse('m2', true);
  Assert.isTrue(rc.areAllReady(), 'Ready check failed to recognize 100% ready state');

  console.log('✓ All Party & Raid System tests passed successfully.');
}
