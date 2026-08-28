/**
 * BardSongbookCatalog.ts & MusicalInstrumentCatalog.ts
 * Bardic Song Scores, Party Combat Auras, and Playable Musical Instruments.
 */

import { SkillConfig } from '../../skills/Skill';

export interface BardSong {
  id: string;
  name: string;
  auraBuffStat: 'attack' | 'defense' | 'speed' | 'manaRegen';
  auraBonusPct: number;
  radiusMeters: number;
  staminaCostPerSec: number;
}

export class BardSongbookCatalog {
  public static readonly SONGS: BardSong[] = [
    {
      id: 'song_vanguard_march',
      name: 'March of the Iron Vanguard',
      auraBuffStat: 'attack',
      auraBonusPct: 0.15,
      radiusMeters: 25.0,
      staminaCostPerSec: 5.0
    },
    {
      id: 'song_celestial_hymn',
      name: 'Hymn of Celestial Resurgence',
      auraBuffStat: 'manaRegen',
      auraBonusPct: 0.25,
      radiusMeters: 30.0,
      staminaCostPerSec: 4.0
    },
    {
      id: 'song_windrunner_allegro',
      name: 'Allegro of the Swift Wind',
      auraBuffStat: 'speed',
      auraBonusPct: 0.2,
      radiusMeters: 20.0,
      staminaCostPerSec: 6.0
    }
  ];
}

export interface InstrumentDefinition {
  id: string;
  name: string;
  type: 'STRINGS' | 'BRASS' | 'WOODWIND' | 'PERCUSSION';
  timbreWarmth: number; // [0, 1]
  volumeDecibels: number;
  songPowerMultiplier: number;
}

export class MusicalInstrumentCatalog {
  public static readonly INSTRUMENTS: InstrumentDefinition[] = [
    {
      id: 'inst_elven_lute',
      name: 'Elven Silverleaf Lute',
      type: 'STRINGS',
      timbreWarmth: 0.85,
      volumeDecibels: 65,
      songPowerMultiplier: 1.25
    },
    {
      id: 'inst_dwarven_drum',
      name: 'Dwarven Deepstone War Drum',
      type: 'PERCUSSION',
      timbreWarmth: 0.95,
      volumeDecibels: 85,
      songPowerMultiplier: 1.4
    }
  ];
}
