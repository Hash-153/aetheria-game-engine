/**
 * EnvironmentalHazardSystem.test.ts
 * Tests for weather hazard ticks, shelter occlusion, and resistance mitigation.
 */

import {
  EnvironmentalHazardSystem,
  HazardTargetEntity
} from '../src/gameplay/environment/EnvironmentalHazardSystem';
import { Assert } from '../src/core/diagnostics/Assert';

export function runEnvironmentalHazardTests(): void {
  console.log('--- Running Environmental Hazard System Tests ---');

  const system = new EnvironmentalHazardSystem();

  // 1. Register Shelter
  system.registerShelter({
    id: 'cave_entrance',
    minX: 0,
    maxX: 50,
    minY: 0,
    maxY: 50,
  });

  Assert.isTrue(system.isPositionSheltered(25, 25) === true, 'Position inside cave should be sheltered');
  Assert.isTrue(system.isPositionSheltered(100, 100) === false, 'Position outside cave should not be sheltered');

  // 2. Set Blizzard Hazard
  system.setWeatherHazard(EnvironmentalHazardSystem.HAZARD_PRESETS.BLIZZARD);
  Assert.isTrue(system.getActiveHazard()?.type === 'BLIZZARD', 'Failed to set active blizzard hazard');

  const entities: HazardTargetEntity[] = [
    {
      id: 'player_sheltered',
      x: 20,
      y: 20,
      health: 100,
      maxHealth: 100,
      elementalResistances: { Ice: 0.0 },
      appliedDebuffs: [],
    },
    {
      id: 'player_exposed_resistant',
      x: 100,
      y: 100,
      health: 100,
      maxHealth: 100,
      elementalResistances: { Ice: 0.5 }, // 50% resistance
      appliedDebuffs: [],
    },
    {
      id: 'player_exposed_unprotected',
      x: 200,
      y: 200,
      health: 100,
      maxHealth: 100,
      elementalResistances: {},
      appliedDebuffs: [],
    },
  ];

  // 3. Tick update (1.5s delta matches Blizzard interval)
  system.update(1.5, entities);

  // Sheltered player takes 0 damage
  Assert.isTrue(entities[0].health === 100, 'Sheltered entity should not take hazard damage');
  Assert.isTrue(entities[0].appliedDebuffs.length === 0, 'Sheltered entity should not receive debuff');

  // Resistant player takes 18 * (1 - 0.5) = 9 damage -> 91 hp
  Assert.isTrue(entities[1].health === 91, 'Resistant entity should take half damage (91 hp expected)');
  Assert.isTrue(entities[1].appliedDebuffs.includes('debuff_frostbite'), 'Debuff should apply to exposed entity');

  // Unprotected player takes 18 damage -> 82 hp
  Assert.isTrue(entities[2].health === 82, 'Unprotected entity should take full 18 damage (82 hp expected)');

  console.log('✓ All Environmental Hazard System tests passed successfully.');
}
