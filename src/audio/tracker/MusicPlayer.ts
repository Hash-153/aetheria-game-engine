/**
 * MusicPlayer.ts
 * Real-time Audio Tracker engine rendering multi-track procedural music.
 */

import { SongTrack } from './TrackerPattern';
import { ProceduralSynth } from '../ProceduralSynth';

export class MusicPlayer {
  public synth: ProceduralSynth;
  public currentTrack: SongTrack | null = null;
  public isPlaying: boolean = false;
  public currentRow: number = 0;
  private timer: number = 0;

  constructor(synth: ProceduralSynth) {
    this.synth = synth;
  }

  public play(track: SongTrack): void {
    this.currentTrack = track;
    this.currentRow = 0;
    this.isPlaying = true;
  }

  public stop(): void {
    this.isPlaying = false;
    this.currentRow = 0;
  }

  public update(deltaTime: number): void {
    if (!this.isPlaying || !this.currentTrack) return;

    // Row duration = 60 / (BPM * 4)
    const rowDuration = 60 / (this.currentTrack.bpm * 4);
    this.timer += deltaTime;

    if (this.timer >= rowDuration) {
      this.timer -= rowDuration;
      this.tickRow();
      this.currentRow = (this.currentRow + 1) % this.currentTrack.channels[0].length;
    }
  }

  private tickRow(): void {
    if (!this.currentTrack) return;

    for (let c = 0; c < this.currentTrack.channels.length; c++) {
      const note = this.currentTrack.channels[c][this.currentRow];
      if (note && note.note > 0) {
        // Convert MIDI note to frequency: f = 440 * 2^((n - 69)/12)
        const freq = 440 * Math.pow(2, (note.note - 69) / 12);
        const wave = c === 0 ? 'triangle' : 'sawtooth';
        this.synth.playTone(freq, 0.12, wave, { attack: 0.01, decay: 0.05, sustain: 0.4, release: 0.05 }, note.volume / 64 * 0.15);
      }
    }
  }
}
