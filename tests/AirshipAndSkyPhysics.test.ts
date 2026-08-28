/**
 * AirshipAndSkyPhysics.test.ts & DistilleryAndFlasks.test.ts
 * Tests for Airship fleet generation, Barometric atmospheric air density, Buoyant lift, and Raid Flask distillation.
 */

import { AirshipFleetGenerator, SkyAtmospherePhysics } from '../src/procgen/airships/AirshipFleetGenerator';
import { AlchemicalFlasksCatalog, DistilleryApparatusStation } from '../src/gameplay/content/distillery/AlchemicalFlasksCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runAirshipAndDistilleryTests(): void {
  console.log('--- Running Airships & Alchemical Distillery Tests ---');

  // 1. Airship Fleet Generator Test
  const fleet = AirshipFleetGenerator.generateAirshipFleet(3);
  Assert.isTrue(fleet.ships.length === 3, 'Airship fleet generator failed to spawn 3 vessels');
  Assert.isTrue(fleet.props.some(p => p.type === 'prop_brass_airship_propeller'), 'Fleet missing brass propellers');

  // 2. Barometric Formula & Buoyant Lift Physics Test
  const seaLevelDensity = SkyAtmospherePhysics.computeAirDensity(0);
  const highAltDensity = SkyAtmospherePhysics.computeAirDensity(4000);
  Assert.isTrue(seaLevelDensity > highAltDensity, 'Air density should decrease at higher altitudes');

  const lift = SkyAtmospherePhysics.computeBuoyancyLift(4500, 1000);
  Assert.isTrue(lift > 10000, 'Hydrogen gas envelope buoyant lift calculation mismatch');

  // 3. Raid Flasks Catalog Test
  const powerFlask = AlchemicalFlasksCatalog.FLASKS.find(f => f.id === 'con_flask_supreme_power')!;
  Assert.isTrue(powerFlask !== undefined && powerFlask.stats?.attack === 90, 'Flask of supreme power stats mismatch');

  // 4. Distillery Fractional Distillation Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_supreme_power',
    name: 'Flask of Supreme Power',
    herbIngredients: [{ itemId: 'mat_dreamfoil', count: 3 }],
    optimalBoilingTempCelsius: 85,
    resultingFlask: powerFlask
  };

  inv.addItem({ id: 'mat_dreamfoil', name: 'Dreamfoil', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 30, sellPrice: 15, icon: '🌿' }, 3);

  // Distill at optimal temperature (85 deg C)
  const distOk = DistilleryApparatusStation.distillFlask(testRecipe, 85, inv);
  Assert.isTrue(distOk.success && distOk.purityYieldPct === 1.0, 'Distillation failed at optimal temperature');
  Assert.isTrue(inv.getItemCount('con_flask_supreme_power') === 1, 'Distilled flask not added to inventory');

  console.log('✓ All Airships & Alchemical Distillery tests passed successfully.');
}
