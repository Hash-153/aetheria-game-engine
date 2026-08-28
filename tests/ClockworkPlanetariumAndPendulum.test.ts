/**
 * ClockworkPlanetariumAndPendulum.test.ts & ChronoHorologyAndStasis.test.ts
 * Tests for Clockwork Planetarium procgen, Nonlinear pendulum period physics, Chronometer artifacts, and Horology crafting.
 */

import { ClockworkPlanetariumGenerator, ChronometerEscapementAndPendulumPhysics } from '../src/procgen/clockwork_planetarium/ClockworkPlanetariumGenerator';
import { ChronometerArtifactsCatalog, HorologyJeweledBench } from '../src/gameplay/content/chrono_horology/ChronometerArtifactsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runPlanetariumAndHorologyTests(): void {
  console.log('--- Running Clockwork Planetarium & Horology Tests ---');

  // 1. Planetarium Generator Test
  const planetarium = ClockworkPlanetariumGenerator.generatePlanetarium(6);
  Assert.isTrue(planetarium.gears.length === 6, 'Planetarium failed to generate 6 gear platforms');
  Assert.isTrue(planetarium.props.some(p => p.type === 'prop_master_chronometer_core'), 'Planetarium missing master chronometer core');

  // 2. Nonlinear Pendulum Period Physics Test (L=4.0m, angle 0.35 rad -> T ~= 4.04 sec)
  const periodSec = ChronometerEscapementAndPendulumPhysics.computeNonlinearPendulumPeriodSec(4.0, 0.35);
  Assert.isTrue(periodSec > 3.9 && periodSec < 4.2, 'Nonlinear pendulum period calculation mismatch');

  // 3. Chronometer Artifacts Catalog Test
  const hourglass = ChronometerArtifactsCatalog.ARTIFACTS.find(a => a.id === 'acc_hourglass_epoch_titan')!;
  Assert.isTrue(hourglass !== undefined && hourglass.stats?.mana === 500, 'Epoch titan hourglass mana stats mismatch');

  // 4. Horology Jeweled Bench Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_epoch_hourglass',
    name: 'Epoch Hourglass',
    rubyAndSpringIngredients: [{ itemId: 'mat_temporal_sand_vial', count: 4 }],
    resultingArtifact: hourglass,
    hairspringPoisingScore: 99
  };

  Assert.isTrue(!HorologyJeweledBench.assembleChronometer(testRecipe, inv), 'Assembly should fail with missing temporal sand vials');

  inv.addItem({ id: 'mat_temporal_sand_vial', name: 'Temporal Sand Vial', description: '', category: 3, rarity: 'Mythic' as any, maxStack: 99, buyPrice: 150, sellPrice: 75, icon: '⏳' }, 4);
  Assert.isTrue(HorologyJeweledBench.assembleChronometer(testRecipe, inv), 'Assembly failed with valid temporal sand vials');
  Assert.isTrue(inv.getItemCount('acc_hourglass_epoch_titan') === 1, 'Assembled hourglass artifact not found in inventory');

  console.log('✓ All Clockwork Planetarium & Horology tests passed successfully.');
}
