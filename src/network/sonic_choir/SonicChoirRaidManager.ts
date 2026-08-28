/**
 * SonicChoirRaidManager.ts
 * 15-Player Cooperative Sonic Choir Raid Boss, Harmonic Chord Matching, and Titan Golem Defeat.
 */

export interface ChordNotePlayerSlot {
  noteName: 'ROOT_C' | 'MAJOR_THIRD_E' | 'PERFECT_FIFTH_G';
  isChanneling: boolean;
  assignedPlayerId: string | null;
}

export class SonicChoirRaidManager {
  public raidId: string;
  public bossHealth: number = 25000;
  public chordSlots: ChordNotePlayerSlot[] = [
    { noteName: 'ROOT_C', isChanneling: false, assignedPlayerId: null },
    { noteName: 'MAJOR_THIRD_E', isChanneling: false, assignedPlayerId: null },
    { noteName: 'PERFECT_FIFTH_G', isChanneling: false, assignedPlayerId: null }
  ];
  public isHarmonicTriadActive: boolean = false;
  public isChoirGolemDefeated: boolean = false;

  constructor(id: string) {
    this.raidId = id;
  }

  public channelNote(playerId: string, note: ChordNotePlayerSlot['noteName']): boolean {
    const slot = this.chordSlots.find(s => s.noteName === note);
    if (!slot) return false;

    slot.assignedPlayerId = playerId;
    slot.isChanneling = true;

    this.isHarmonicTriadActive = this.chordSlots.every(s => s.isChanneling);
    if (this.isHarmonicTriadActive) {
      this.bossHealth = Math.max(0, this.bossHealth - 5000);
      if (this.bossHealth === 0) {
        this.isChoirGolemDefeated = true;
      }
    }

    return this.isHarmonicTriadActive;
  }
}
