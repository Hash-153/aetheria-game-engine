/**
 * DwarvenSteamAndThermodynamics.test.ts & SteamArmorAndBoilers.test.ts
 * Tests for Dwarven Steam Foundries, Thermodynamics PV=nRT, Steam Exoskeleton armor, and Boilers.
 */

import { DwarvenSteamFoundryGenerator, SuperheatedSteamThermodynamicsPhysics } from '../src/procgen/dwarven_steam/DwarvenSteamFoundryGenerator';
import { SteamPoweredArmorCatalog, PneumaticBoilerWorkbench } from '../src/gameplay/content/steam_power/SteamPoweredArmorCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runDwarvenSteamTests(): void {
  console.log('--- Running Dwarven Steam & Thermodynamics Tests ---');

  // 1. Steam Foundry Generator Test
  const foundry = DwarvenSteamFoundryGenerator.generateFoundry(8);
  Assert.isTrue(foundry.valves.length === 8, 'Foundry failed to generate 8 steam pressure valve nodes');
  Assert.isTrue(foundry.props.some(p => p.type === 'prop_geothermal_piston_turbine'), 'Foundry missing central piston turbine');

  // 2. Superheated Steam Thermodynamics Pressure Physics Test (1000 moles, 550 K in 0.5 m3 -> ~91.4 Bar)
  const pBar = SuperheatedSteamThermodynamicsPhysics.computeSteamPressureBar(1000, 550, 0.5);
  Assert.isTrue(pBar > 80 && pBar < 100, 'Thermodynamic steam pressure calculation mismatch');

  // 3. Steam Powered Armor Catalog Test
  const exoskeleton = SteamPoweredArmorCatalog.ARMOR.find(a => a.id === 'arm_steam_colossus_harness')!;
  Assert.isTrue(exoskeleton !== undefined && exoskeleton.stats?.attack === 150, 'Steam exoskeleton attack stats mismatch');

  // 4. Pneumatic Boiler Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_steam_exoskeleton',
    name: 'Steam Exoskeleton',
    brassAndPistonIngredients: [{ itemId: 'mat_brass_steam_piston', count: 4 }],
    resultingGear: exoskeleton,
    steamPressureSealScore: 98
  };

  Assert.isTrue(!PneumaticBoilerWorkbench.buildSteamMachine(testRecipe, inv), 'Crafting should fail with missing steam pistons');

  inv.addItem({ id: 'mat_brass_steam_piston', name: 'Brass Steam Piston', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 120, sellPrice: 60, icon: '⚙️' }, 4);
  Assert.isTrue(PneumaticBoilerWorkbench.buildSteamMachine(testRecipe, inv), 'Crafting failed with valid steam pistons');
  Assert.isTrue(inv.getItemCount('arm_steam_colossus_harness') === 1, 'Crafted exoskeleton not found in inventory');

  console.log('✓ All Dwarven Steam & Thermodynamics tests passed successfully.');
}
