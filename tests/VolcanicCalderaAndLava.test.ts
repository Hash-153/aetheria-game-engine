/**
 * VolcanicCalderaAndLava.test.ts & BardSongsAndInstruments.test.ts
 * Tests for Volcanic Caldera generation, Thermal radiation damage, Bardic Song Auras, and Playable Instruments.
 */

import { VolcanicCalderaGenerator, MagmaLavaPhysics } from '../src/procgen/volcano/VolcanicCalderaGenerator';
import { BardSongbookCatalog, MusicalInstrumentCatalog } from '../src/gameplay/content/bard/BardSongbookCatalog';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runVolcanoAndBardTests(): void {
  console.log('--- Running Volcano & Bard Songbook Tests ---');

  // 1. Volcanic Caldera Generator Test
  const caldera = VolcanicCalderaGenerator.generateCaldera(60.0);
  Assert.isTrue(caldera.bridges.length === 4, 'Caldera should have 4 cardinal obsidian bridges');
  Assert.isTrue(caldera.props.some(p => p.type === 'prop_molten_altar'), 'Caldera missing central molten altar');

  // 2. Magma Thermal Heat Damage Test
  const damageClose = MagmaLavaPhysics.computeThermalHeatDamage(new Vector2(5, 5), new Vector2(0, 0), 25.0);
  Assert.isTrue(damageClose > 0, 'Standing near lava should inflict thermal heat damage');
  const damageFar = MagmaLavaPhysics.computeThermalHeatDamage(new Vector2(100, 100), new Vector2(0, 0), 25.0);
  Assert.isTrue(damageFar === 0, 'Standing far from lava should inflict 0 heat damage');

  // 3. Bard Songbook Auras Test
  const marchSong = BardSongbookCatalog.SONGS.find(s => s.id === 'song_vanguard_march');
  Assert.isTrue(marchSong !== undefined && marchSong.auraBonusPct === 0.15, 'Vanguard march aura buff mismatch');

  // 4. Musical Instruments Test
  const drum = MusicalInstrumentCatalog.INSTRUMENTS.find(i => i.id === 'inst_dwarven_drum');
  Assert.isTrue(drum !== undefined && drum.volumeDecibels === 85, 'Dwarven drum acoustics mismatch');

  console.log('✓ All Volcano & Bard Songbook tests passed successfully.');
}
