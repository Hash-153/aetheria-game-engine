/**
 * AetherCitadelAndPlasma.test.ts & CartographyAndPaperMill.test.ts
 * Tests for Aether Citadel procgen, Paschen's Law breakdown voltage, Enchanted maps, and Paper mills.
 */

import { AetherCitadelGenerator, AuroralPlasmaAndDielectricBreakdownPhysics } from '../src/procgen/aether_citadel/AetherCitadelGenerator';
import { EnchantedMapsCatalog, CartographyPaperMill } from '../src/gameplay/content/cartography/EnchantedMapsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runAetherAndCartographyTests(): void {
  console.log('--- Running Aether Citadel & Cartography Tests ---');

  // 1. Aether Citadel Generator Test
  const citadel = AetherCitadelGenerator.generateCitadel(7);
  Assert.isTrue(citadel.platforms.length === 7, 'Citadel failed to generate 7 cloud platforms');
  Assert.isTrue(citadel.props.some(p => p.type === 'prop_master_aether_resonance_spire'), 'Citadel missing central resonance spire');

  // 2. Paschen's Law Electrical Breakdown Voltage Test (p=760 Torr, d=0.5 cm -> ~17-25 kV in air/gas)
  const vBreakdown = AuroralPlasmaAndDielectricBreakdownPhysics.computeBreakdownVoltageVolts(760.0, 0.5);
  Assert.isTrue(vBreakdown > 5000 && vBreakdown < 50000, 'Paschen\'s law breakdown voltage calculation mismatch');

  // 3. Enchanted Maps Catalog Test
  const titanMap = EnchantedMapsCatalog.MAPS.find(m => m.id === 'con_map_hidden_titan_vaults')!;
  Assert.isTrue(titanMap !== undefined && titanMap.buyPrice === 2600, 'Titan map buy price mismatch');

  // 4. Cartography Paper Mill Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_titan_map',
    name: 'Titan Vault Map',
    celluloseAndInkIngredients: [{ itemId: 'mat_mulberry_parchment_sheet', count: 2 }],
    resultingProduct: titanMap,
    parchmentCalenderingScore: 99
  };

  Assert.isTrue(!CartographyPaperMill.millParchmentMap(testRecipe, inv), 'Milling should fail with missing parchment sheets');

  inv.addItem({ id: 'mat_mulberry_parchment_sheet', name: 'Mulberry Parchment Sheet', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 100, sellPrice: 50, icon: '📜' }, 2);
  Assert.isTrue(CartographyPaperMill.millParchmentMap(testRecipe, inv), 'Milling failed with valid parchment sheets');
  Assert.isTrue(inv.getItemCount('con_map_hidden_titan_vaults') === 1, 'Milled map artifact not found in inventory');

  console.log('✓ All Aether Citadel & Cartography tests passed successfully.');
}
