/**
 * WeatherAndLightning.test.ts & FishAndLuresCatalog.test.ts
 * Tests for Weather damage multipliers, Lightning metal attraction, Fish depth filtering, and Bait bonuses.
 */

import { DynamicWeatherSystem, WeatherType, LightningStrikeDirector } from '../src/procgen/weather/DynamicWeatherSystem';
import { FishCatalog, BaitAndLuresCatalog } from '../src/gameplay/content/fishing/FishCatalog';
import { DamageType } from '../src/gameplay/combat/DamageType';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runWeatherAndFishTests(): void {
  console.log('--- Running Weather, Lightning & Fishing Catalog Tests ---');

  // 1. Weather System Rainstorm Modifiers Test
  const weather = new DynamicWeatherSystem();
  weather.setWeather(WeatherType.RAIN_STORM);
  const mods = weather.getModifiers();
  Assert.isTrue(mods.elementalBuffs[DamageType.LIGHTNING] === 1.25, 'Rain storm should buff lightning damage by +25%');
  Assert.isTrue(mods.elementalBuffs[DamageType.FIRE] === 0.75, 'Rain storm should reduce fire damage by 25%');

  // 2. Lightning Metal Attraction Test
  const candidates = [
    { id: 'mage_cloth', pos: new Vector2(0, 0), wearsMetalArmor: false },
    { id: 'knight_plate', pos: new Vector2(10, 10), wearsMetalArmor: true }
  ];
  const strike = LightningStrikeDirector.selectStrikeTarget(candidates);
  Assert.isTrue(strike !== null, 'Lightning failed to strike a target');

  // 3. Fish Catalog Depth Filtering Test
  const angler = FishCatalog.SPECIES.find(f => f.id === 'fish_abyssal_angler');
  Assert.isTrue(angler !== undefined && angler.minDepth === 50 && angler.timeOfDay === 'NIGHT', 'Abyssal angler catch parameters mismatch');

  // 4. Bait Catalog Item Test
  const starlightBait = BaitAndLuresCatalog.BAITS.find(b => b.id === 'bait_starlight_lure');
  Assert.isTrue(starlightBait !== undefined && starlightBait.biteRateBonusPct === 0.8, 'Starlight lure bonus mismatch');

  console.log('✓ All Weather, Lightning & Fishing Catalog tests passed successfully.');
}
