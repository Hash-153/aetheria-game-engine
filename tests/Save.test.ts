/**
 * Save.test.ts
 * Tests for CRC32 integrity verification and state serialization.
 */

import { Checksum } from '../src/save/Checksum';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSaveTests(): void {
  console.log('--- Running Save Tests ---');

  const testString = 'The quick brown fox jumps over the lazy dog';
  const crc = Checksum.crc32(testString);
  Assert.isTrue(crc === 0x414fa339, `CRC32 mismatch: expected 0x414fa339, got ${crc.toString(16)}`);

  console.log('✓ All Save tests passed successfully.');
}
