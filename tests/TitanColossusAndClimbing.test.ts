/**
 * TitanColossusAndClimbing.test.ts & ToxicityAndDecoctions.test.ts
 * Tests for 80-meter Colossus generation, Climbing stamina drain, Toxicity meters, and Overdose decay.
 */

import { TitanColossusGenerator, ColossusClimbingPhysics } from '../src/procgen/colossus/TitanColossusGenerator';
import { ToxicityOverdoseSystem, DecoctionsCatalog } from '../src/gameplay/content/toxicity/ToxicityOverdoseSystem';
import { Assert } from '../src/core/diagnostics/Assert';

export function runColossusAndToxicityTests(): void {
  console.log('--- Running Titan Colossus & Toxicity Tests ---');

  // 1. Titan Colossus Generator Test
  const colossus = TitanColossusGenerator.generateColossus(80.0);
  Assert.isTrue(colossus.gripNodes.length >= 10, 'Colossus generated too few grip nodes');
  Assert.isTrue(colossus.gripNodes.some(n => n.isWeakPointSigil), 'Colossus missing vulnerable weak-point rune sigils');

  // 2. Climbing Stamina Drain Physics Test
  const calmDrain = ColossusClimbingPhysics.computeClimbingStaminaDrain(false, 1.0);
  const violentShakeDrain = ColossusClimbingPhysics.computeClimbingStaminaDrain(true, 1.0);
  Assert.isTrue(violentShakeDrain > calmDrain * 3, 'Violent colossus shaking should significantly increase stamina drain');

  // 3. Toxicity Overdose System Test
  const tox = new ToxicityOverdoseSystem();
  Assert.isTrue(!tox.drinkPotion(50.0).overdosed, '50% toxicity should not trigger overdose');
  Assert.isTrue(tox.drinkPotion(35.0).overdosed, '85% toxicity failed to trigger overdose state (>75%)');

  const overdoseDmg = tox.computeOverdoseDamage(1.0);
  Assert.isTrue(overdoseDmg > 0, 'Failed to compute health decay damage while overdosing');

  tox.cleanseToxicity();
  Assert.isTrue(tox.currentToxicityPct === 0, 'White honey potion failed to cleanse toxicity');

  // 4. Decoctions Catalog Test
  const wolfDec = DecoctionsCatalog.DECOCTIONS.find(d => d.id === 'dec_werewolf_vigor')!;
  Assert.isTrue(wolfDec !== undefined && wolfDec.stats?.speed === 30, 'Werewolf decoction speed stats mismatch');

  console.log('✓ All Titan Colossus & Toxicity tests passed successfully.');
}
