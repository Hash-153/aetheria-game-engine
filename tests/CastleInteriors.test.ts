/**
 * CastleInteriors.test.ts
 * Tests for Procedural Throne Rooms, Royal Libraries, and Prop placements.
 */

import { ThroneRoomGenerator, RoyalLibraryGenerator } from '../src/procgen/castle_interiors/ThroneRoomGenerator';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCastleInteriorsTests(): void {
  console.log('--- Running Castle Interiors Tests ---');

  // 1. Throne Room Generator Test
  const throneProps = ThroneRoomGenerator.generateThroneRoom(16, 20);
  Assert.isTrue(throneProps.length > 5, 'Throne room generator produced too few props');
  Assert.isTrue(throneProps.some(p => p.type === 'prop_royal_gold_throne'), 'Throne room missing royal throne');
  Assert.isTrue(throneProps.some(p => p.type === 'prop_velvet_carpet_tile'), 'Throne room missing carpet runner');

  // 2. Royal Library Generator Test
  const libProps = RoyalLibraryGenerator.generateLibrary(14, 14);
  Assert.isTrue(libProps.some(p => p.type === 'prop_tall_bookshelf'), 'Royal library missing bookshelves');
  Assert.isTrue(libProps.some(p => p.type === 'prop_celestial_armillary_sphere'), 'Royal library missing armillary sphere');

  console.log('✓ All Castle Interiors tests passed successfully.');
}
