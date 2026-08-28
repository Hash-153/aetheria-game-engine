/**
 * GlobalWorldSeasons.test.ts
 * Tests for Dynamic 4-Season Realm Calendar, Lake Surface Freezing, and Harvest Drop Modifiers.
 */

import { GlobalWorldSeasonsManager, SeasonType } from '../src/network/world_seasons/GlobalWorldSeasonsManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runWorldSeasonsTests(): void {
  console.log('--- Running Global World Seasons Tests ---');

  // 1. Initial Season State Test
  const seasonsMgr = new GlobalWorldSeasonsManager();
  Assert.isTrue(seasonsMgr.currentSeason === SeasonType.SPRING_THAW, 'Initial season should be Spring Thaw');
  Assert.isTrue(!seasonsMgr.isLakeSurfaceFrozen(), 'Lakes should not be frozen during Spring Thaw');

  // 2. Advance Days through Seasons (30 days -> Summer Solstice)
  for (let d = 1; d <= 30; d++) {
    seasonsMgr.advanceDay();
  }
  Assert.isTrue(seasonsMgr.currentSeason === SeasonType.SUMMER_SOLSTICE, 'Season failed to transition to Summer Solstice after 30 days');

  // 3. Autumn Harvest Yield Bonus Test (30 days -> Autumn Harvest)
  for (let d = 1; d <= 30; d++) {
    seasonsMgr.advanceDay();
  }
  Assert.isTrue(seasonsMgr.currentSeason === SeasonType.AUTUMN_HARVEST, 'Season failed to transition to Autumn Harvest');
  Assert.isTrue(seasonsMgr.getHarvestYieldMultiplier() === 1.5, 'Autumn harvest 1.5x yield bonus mismatch');

  // 4. Winter Blizzard Freezing Lakes Test (30 days -> Winter Blizzard)
  for (let d = 1; d <= 30; d++) {
    seasonsMgr.advanceDay();
  }
  Assert.isTrue(seasonsMgr.currentSeason === SeasonType.WINTER_BLIZZARD, 'Season failed to transition to Winter Blizzard');
  Assert.isTrue(seasonsMgr.isLakeSurfaceFrozen(), 'Lake surfaces should freeze solid during Winter Blizzard');

  console.log('✓ All Global World Seasons tests passed successfully.');
}
