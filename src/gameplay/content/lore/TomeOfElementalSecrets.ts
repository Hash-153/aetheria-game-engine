/**
 * TomeOfElementalSecrets.ts & BestiaryHabitatGuide.ts
 * Planar Physics Treatises, Elemental Reactions, and Tactical Field Guides.
 */

import { LoreBook } from './ChroniclesOfAetheria';

export class TomeOfElementalSecrets {
  public static readonly TOME: LoreBook = {
    id: 'lore_elemental_treatise',
    title: 'Treatise on Planar Harmonics',
    author: 'Archmage Solon of the Citadel',
    era: 'Third Era of Arcana',
    chapters: [
      'The six fundamental affinities—Fire, Ice, Lightning, Poison, Holy, and Void—interact via cyclical amplification.',
      'Applying Fire to a Frozen target creates a Flash Steam rupture, staggering enemies and melting crystalline armor.',
      'Discharging Lightning into Water creates a continuous conductive electrified field that stuns all grounded combatants.'
    ]
  };
}

export class BestiaryHabitatGuide {
  public static readonly FIELD_GUIDE: Record<string, string> = {
    volcanic_depths: 'In volcanic environments, monsters resist fire and burn statuses but take 50% extra cold damage from cryomancy.',
    frozen_peaks: 'Frost drakes and ice golems inflict chilling debuffs that stack to permanent freeze; equip heavy fur cloaks or fire elixirs.',
    void_rifts: 'Aberrations distort local gravity; keep mobile and use radiant holy weapons to rupture their psionic barrier shields.'
  };
}
