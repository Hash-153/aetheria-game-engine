/**
 * ProceduralMusicComposer.ts
 * Algorithmic Modal Music Generator generating chord progressions, arpeggios, and melodies in real time.
 */

export enum MusicalScale {
  DORIAN = 'DORIAN',
  PHRYGIAN = 'PHRYGIAN',
  AEOLIAN = 'AEOLIAN', // Natural Minor
  LYDIAN = 'LYDIAN'
}

export class ProceduralMusicComposer {
  public static readonly SCALE_INTERVALS: Record<MusicalScale, number[]> = {
    [MusicalScale.DORIAN]: [0, 2, 3, 5, 7, 9, 10],
    [MusicalScale.PHRYGIAN]: [0, 1, 3, 5, 7, 8, 10],
    [MusicalScale.AEOLIAN]: [0, 2, 3, 5, 7, 8, 10],
    [MusicalScale.LYDIAN]: [0, 2, 4, 6, 7, 9, 11]
  };

  /** Converts MIDI note number to fundamental frequency in Hertz */
  public static midiToFrequency(midiNote: number): number {
    return 440 * Math.pow(2, (midiNote - 69) / 12);
  }

  /** Generates a 4-chord progression based on root note and scale */
  public static generateChordProgression(rootMidi: number, scale: MusicalScale): number[][] {
    const intervals = this.SCALE_INTERVALS[scale];
    const chords: number[][] = [];

    const degrees = [0, 3, 4, 5]; // I, IV, V, VI degrees
    for (const deg of degrees) {
      const root = rootMidi + intervals[deg % intervals.length];
      const third = rootMidi + intervals[(deg + 2) % intervals.length];
      const fifth = rootMidi + intervals[(deg + 4) % intervals.length];
      chords.push([root, third, fifth]);
    }

    return chords;
  }
}
