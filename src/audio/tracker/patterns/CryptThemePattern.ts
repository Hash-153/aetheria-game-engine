/**
 * CryptThemePattern.ts & BossThemePattern.ts
 * Multi-Channel 4-Voice Tracker Patterns for Ambient Catacombs and Boss Arenas.
 */

import { TrackerPattern, TrackerNote } from '../TrackerPattern';

export class CryptThemePattern {
  public static createPattern(): TrackerPattern {
    const p = new TrackerPattern(4, 32); // 4 channels, 32 rows

    // Channel 0: Bassline (D Minor: D1 -> F1 -> G1 -> A1)
    const basslineNotes = [38, 41, 43, 45]; // MIDI
    for (let r = 0; r < 32; r += 8) {
      p.setNote(0, r, { note: basslineNotes[(r / 8) % 4], volume: 0.8, instrument: 0 });
    }

    // Channel 1: Haunting Crystal Bells Arpeggio
    const bellNotes = [62, 65, 69, 74, 72, 69, 65, 62];
    for (let r = 0; r < 32; r += 4) {
      p.setNote(1, r, { note: bellNotes[(r / 4) % bellNotes.length], volume: 0.5, instrument: 1 });
    }

    // Channel 2: Ambient Pad Chord Swells
    p.setNote(2, 0, { note: 50, volume: 0.6, instrument: 2 });
    p.setNote(2, 16, { note: 53, volume: 0.6, instrument: 2 });

    // Channel 3: Ghostly Percussion
    for (let r = 0; r < 32; r += 2) {
      p.setNote(3, r, { note: 36, volume: r % 4 === 0 ? 0.7 : 0.3, instrument: 3 });
    }

    return p;
  }
}

export class BossThemePattern {
  public static createPattern(): TrackerPattern {
    const p = new TrackerPattern(4, 32);

    // Channel 0: Driving 16th-Note Fast Bassline (A Minor)
    for (let r = 0; r < 32; r++) {
      p.setNote(0, r, { note: r % 4 === 0 ? 33 : 45, volume: 0.9, instrument: 0 });
    }

    // Channel 1: Screaming Distorted Lead Saw
    const leadNotes = [57, 60, 64, 69, 67, 65, 64, 60];
    for (let r = 0; r < 32; r += 4) {
      p.setNote(1, r, { note: leadNotes[(r / 4) % leadNotes.length], volume: 0.85, instrument: 1 });
    }

    // Channel 3: Heavy Kick & Snare Beat
    for (let r = 0; r < 32; r += 4) {
      p.setNote(3, r, { note: 36, volume: 1.0, instrument: 3 }); // Kick
      p.setNote(3, r + 2, { note: 38, volume: 0.9, instrument: 3 }); // Snare
    }

    return p;
  }
}
