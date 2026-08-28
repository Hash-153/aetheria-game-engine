/**
 * AlchemicalGreenhouseAndHumidity.test.ts & BotanicalCultivationAndHerbs.test.ts
 * Tests for Alchemical Greenhouse procgen, Solar heat gain thermodynamics, Rare herbs, and Hydroponics.
 */

import { AlchemicalGreenhouseGenerator, GreenhouseThermodynamicsAndHumidityPhysics } from '../src/procgen/alchemical_greenhouse/AlchemicalGreenhouseGenerator';
import { RareHerbsCatalog, BotanicalHydroponicsStation } from '../src/gameplay/content/botanical_cultivation/RareHerbsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGreenhouseAndBotanyTests(): void {
  console.log('--- Running Alchemical Greenhouse & Botany Tests ---');

  // 1. Alchemical Greenhouse Generator Test
  const greenhouse = AlchemicalGreenhouseGenerator.generateGreenhouse(6);
  Assert.isTrue(greenhouse.beds.length > 0, 'Greenhouse failed to generate grow beds');
  Assert.isTrue(greenhouse.props.some(p => p.type === 'prop_grand_alembic_distillery'), 'Greenhouse missing central distillation alembic');

  // 2. Solar Radiation Heat Gain Physics Test (800 W/m2 * 0.85 transmittance * 350 m2 glass area = 238,000 Watts)
  const qWatts = GreenhouseThermodynamicsAndHumidityPhysics.computeSolarHeatGainWatts(800.0, 0.85, 350.0);
  Assert.isTrue(qWatts === 238000, 'Solar greenhouse heat gain calculation mismatch');

  // 3. Rare Herbs Catalog Test
  const mandrake = RareHerbsCatalog.HERBS.find(h => h.id === 'acc_mandrake_root_amulet')!;
  Assert.isTrue(mandrake !== undefined && mandrake.stats?.health === 300, 'Mandrake amulet health stats mismatch');

  // 4. Botanical Hydroponics Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_astral_orchid',
    name: 'Astral Orchid',
    seedAndSoilIngredients: [{ itemId: 'mat_astral_seed', count: 2 }],
    resultingPlant: RareHerbsCatalog.HERBS[0],
    hydroponicPhLevel: 6.5
  };

  Assert.isTrue(!BotanicalHydroponicsStation.cultivateRareHerb(testRecipe, inv), 'Cultivation should fail with missing astral seeds');

  inv.addItem({ id: 'mat_astral_seed', name: 'Astral Seed', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 40, sellPrice: 20, icon: '🌱' }, 2);
  Assert.isTrue(BotanicalHydroponicsStation.cultivateRareHerb(testRecipe, inv), 'Cultivation failed with valid astral seeds');
  Assert.isTrue(inv.getItemCount('mat_astral_orchid') === 1, 'Cultivated herb not found in inventory');

  console.log('✓ All Alchemical Greenhouse & Botany tests passed successfully.');
}
