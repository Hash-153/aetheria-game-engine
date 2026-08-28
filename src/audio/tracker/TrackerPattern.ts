/**
 * TrackerPattern.ts & SoundTracks.ts
 * Multi-channel pattern sequencing and chiptune song catalog.
 */

export interface TrackerNote {
  note: number;        // MIDI note number (60 = Middle C)
  instrument: number;  // Instrument preset ID
  volume: number;      // 0 to 64
  effect: number;      // Effect command
  param: number;       // Effect parameter
}

export type ChannelPattern = (TrackerNote | null)[];

export class TrackerPattern {
  public channelData: (TrackerNote | null)[][];
  public channels: number;
  public rows: number;

  constructor(channels: number = 4, rows: number = 32) {
    this.channels = channels;
    this.rows = rows;
    this.channelData = Array.from({ length: channels }, () => new Array(rows).fill(null));
  }

  public setNote(channel: number, row: number, note: Partial<TrackerNote>): void {
    if (channel < 0 || channel >= this.channels || row < 0 || row >= this.rows) return;
    this.channelData[channel][row] = {
      note: note.note ?? 60,
      instrument: note.instrument ?? 0,
      volume: note.volume ?? 64,
      effect: note.effect ?? 0,
      param: note.param ?? 0
    };
  }

  public getNote(channel: number, row: number): TrackerNote | null {
    if (channel < 0 || channel >= this.channels || row < 0 || row >= this.rows) return null;
    return this.channelData[channel][row];
  }
}

export interface SongTrack {
  name: string;
  bpm: number;
  speed: number;
  channels: ChannelPattern[];
}

export class SoundTracks {
  public static getDungeonTheme(): SongTrack {
    const c1: ChannelPattern = [];
    const c2: ChannelPattern = [];

    // Simple 32-step bass groove and lead arpeggio
    const bassNotes = [36, 0, 36, 0, 39, 0, 41, 0, 36, 0, 36, 0, 44, 0, 43, 0];
    const leadNotes = [60, 63, 67, 72, 63, 67, 72, 75, 60, 63, 67, 72, 70, 67, 63, 60];

    for (let i = 0; i < 32; i++) {
      const bn = bassNotes[i % 16];
      const ln = leadNotes[i % 16];

      c1.push(bn > 0 ? { note: bn, instrument: 0, volume: 48, effect: 0, param: 0 } : null);
      c2.push(ln > 0 ? { note: ln, instrument: 1, volume: 40, effect: 0, param: 0 } : null);
    }

    return {
      name: 'Catacomb Resonance',
      bpm: 128,
      speed: 6,
      channels: [c1, c2]
    };
  }
}
