/**
 * SeasonPassAndChallenges.test.ts
 * Tests for 100-Tier Season Battle Pass progression, XP milestones, and Free/Premium reward claiming.
 */

import { SeasonPassManager } from '../src/network/battle_pass/SeasonPassManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSeasonPassTests(): void {
  console.log('--- Running Season Pass & Battle Progression Tests ---');

  // 1. Battle Pass Leveling Test
  const pass = new SeasonPassManager();
  Assert.isTrue(pass.getCurrentTier() === 1, 'Initial pass tier should be 1');

  pass.addPassXP(2500); // 2500 XP -> Tier 3
  Assert.isTrue(pass.getCurrentTier() === 3, 'Pass tier calculation from XP mismatch (expected Tier 3)');

  // 2. Free Reward Claiming Test
  const claimFree1 = pass.claimReward(1, false);
  Assert.isTrue(claimFree1.success && claimFree1.rewardId === 'free_reward_tier_1', 'Failed to claim Tier 1 Free reward');

  // Duplicate claim should fail
  const claimFreeDup = pass.claimReward(1, false);
  Assert.isTrue(!claimFreeDup.success, 'Duplicate free reward claim should fail');

  // 3. Premium Reward Claiming Test (Without Premium Pass)
  const claimPremWithoutPass = pass.claimReward(1, true);
  Assert.isTrue(!claimPremWithoutPass.success, 'Premium reward claim should fail when user lacks premium pass');

  // Upgrade to Premium
  pass.hasPremiumPass = true;
  const claimPremWithPass = pass.claimReward(1, true);
  Assert.isTrue(claimPremWithPass.success && claimPremWithPass.rewardId === 'prem_reward_tier_1', 'Failed to claim Tier 1 Premium reward after purchase');

  // Unearned tier claim should fail
  const claimFuture = pass.claimReward(10, false);
  Assert.isTrue(!claimFuture.success, 'Claiming unearned tier reward should fail');

  console.log('✓ All Season Pass & Battle Progression tests passed successfully.');
}
