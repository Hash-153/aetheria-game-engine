/**
 * WaveEncountersAndEliteAffix.test.ts & AudioTrackerPatterns.test.ts
 * Tests for Wave Encounters, Elite Affixes, Ambush Proximity, and 4-Channel Tracker Pattern structures.
 */

import { WaveEncounterDirector, EliteAffixSystem } from '../src/gameplay/encounters/WaveEncounterDirector';
import { DungeonAmbushTrigger } from '../src/gameplay/encounters/DungeonAmbushTrigger';
import { CryptThemePattern, BossThemePattern } from '../src/audio/tracker/patterns/CryptThemePattern';
import { UndeadMonsters } from '../src/gameplay/content/bestiary/UndeadMonsters';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runWaveAndAudioTests(): void {
  console.log('--- Running Wave Encounter, Elite Affix & Audio Tracker Tests ---');

  // 1. Wave Encounter Director Test
  const director = new WaveEncounterDirector();
  const w1 = director.startNextWave();
  Assert.isTrue(w1.waveNumber === 1 && !w1.isBossWave && w1.monsterTypes.length > 0, 'Wave 1 failed to spawn monsters');

  // Fast forward to final boss wave
  director.startNextWave();
  director.startNextWave();
  director.startNextWave();
  const bossWave = director.startNextWave();
  Assert.isTrue(bossWave.isBossWave && director.isCompleted, 'Final wave should be boss wave and mark director complete');

  // 2. Elite Affix Multipliers Test
  const skeleton = UndeadMonsters.ENTRIES[0];
  const elite = EliteAffixSystem.applyAffixes(skeleton, 2);
  Assert.isTrue(elite.health > skeleton.health * 2, 'Elite monster health scaling multiplier failed');
  Assert.isTrue(elite.affixes.length === 2, 'Elite affix assignment count mismatch');

  // 3. Dungeon Ambush Proximity Trigger Test
  const ambush = new DungeonAmbushTrigger(new Vector2(100, 100), 50.0, [{ monsterType: 'und_crypt_crawler', spawnOffset: new Vector2(0, 0) }]);
  Assert.isTrue(ambush.checkTrigger(new Vector2(0, 0)) === null, 'Ambush triggered when player was too far');
  const spawns = ambush.checkTrigger(new Vector2(90, 95));
  Assert.isTrue(spawns !== null && spawns.length === 1, 'Ambush failed to trigger in close proximity');
  Assert.isTrue(ambush.checkTrigger(new Vector2(90, 95)) === null, 'Ambush triggered multiple times');

  // 4. Audio Tracker Pattern Test
  const cryptPattern = CryptThemePattern.createPattern();
  Assert.isTrue(cryptPattern.channels === 4 && cryptPattern.rows === 32, 'Crypt tracker pattern dimensions mismatch');
  const bossPattern = BossThemePattern.createPattern();
  Assert.isTrue(bossPattern.channels === 4 && bossPattern.rows === 32, 'Boss tracker pattern dimensions mismatch');

  console.log('✓ All Wave Encounter, Elite Affix & Audio Tracker tests passed successfully.');
}
