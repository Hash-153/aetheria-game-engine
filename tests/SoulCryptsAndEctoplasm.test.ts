/**
 * SoulCryptsAndEctoplasm.test.ts & CandlecraftAndWaxes.test.ts
 * Tests for Soul Crypts, Non-Newtonian Ectoplasm Viscosity, Candlecraft recipes, and Demon ward smoke.
 */

import { SoulCryptsGenerator, SoulEctoplasmPhysics } from '../src/procgen/soul_crypts/SoulCryptsGenerator';
import { ThaumaturgicalCandlesCatalog, CandlePouringStation } from '../src/gameplay/content/candlecraft/ThaumaturgicalCandlesCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSoulAndCandleTests(): void {
  console.log('--- Running Soul Crypts & Candlecraft Tests ---');

  // 1. Soul Crypts Generator Test
  const crypt = SoulCryptsGenerator.generateCrypt(5);
  Assert.isTrue(crypt.pillars.length === 5, 'Soul crypt failed to spawn 5 soul lantern pillars');
  Assert.isTrue(crypt.props.some(p => p.type === 'prop_lich_phylactery_sarcophagus'), 'Crypt missing phylactery sarcophagus');

  // 2. Non-Newtonian Shear-Thinning Ectoplasm Viscosity Test
  const atRestViscosity = SoulEctoplasmPhysics.computeEctoplasmViscosity(0.1);
  const fastShearViscosity = SoulEctoplasmPhysics.computeEctoplasmViscosity(100.0);
  Assert.isTrue(atRestViscosity > fastShearViscosity, 'Ectoplasm failed to exhibit shear-thinning fluid behavior');

  // 3. Thaumaturgical Candles Catalog Test
  const wardCandle = ThaumaturgicalCandlesCatalog.CANDLES.find(c => c.id === 'cnd_warding_sage')!;
  Assert.isTrue(wardCandle !== undefined && wardCandle.buffValuePct === 30.0, 'Necromantic ward candle stats mismatch');

  // 4. Candle Pouring Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_ward_candle',
    name: 'Ward Candle',
    waxIngredients: [{ itemId: 'mat_purified_beeswax', count: 3 }],
    resultingCandle: wardCandle,
    meltingTempCelsius: 64
  };

  Assert.isTrue(!CandlePouringStation.pourCandle(testRecipe, inv), 'Crafting should fail with missing beeswax');

  inv.addItem({ id: 'mat_purified_beeswax', name: 'Purified Beeswax', description: '', category: 3, rarity: 'Common' as any, maxStack: 99, buyPrice: 15, sellPrice: 7, icon: '🍯' }, 3);
  Assert.isTrue(CandlePouringStation.pourCandle(testRecipe, inv), 'Crafting failed with valid beeswax');
  Assert.isTrue(inv.getItemCount('cnd_warding_sage_item') === 1, 'Poured candle not found in inventory');

  console.log('✓ All Soul Crypts & Candlecraft tests passed successfully.');
}
