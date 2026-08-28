/**
 * ChroniclesOfAetheria.ts & BestiaryLoreEntries.ts
 * Deep World Lore Volumes, Historical Chronicles, and Monster Biology Treatises.
 */

export interface LoreBook {
  id: string;
  title: string;
  author: string;
  era: string;
  chapters: string[];
}

export class ChroniclesOfAetheria {
  public static readonly VOLUMES: LoreBook[] = [
    {
      id: 'lore_dawning_of_titans',
      title: 'Vol I: The Dawning of the Titans',
      author: 'Archivist Elidor of the High Sanctum',
      era: 'First Era of Light',
      chapters: [
        'In the primordial dark before the birth of stars, six colossal Titans carved the continents from celestial magma.',
        'They planted the Heartstones in the deep roots of the world to anchor gravity and stave off the cosmic void.'
      ]
    },
    {
      id: 'lore_the_shattering',
      title: 'Vol II: The Cataclysmic Shattering',
      author: 'Grand Scholar Raymond',
      era: 'Second Era of Strife',
      chapters: [
        'When the King of Ignis dared to breach the celestial seal, the Heartstone cracked, unleashing demonic legions from the molten core.',
        'Continents drifted apart as dimensional rifts opened across the sky, raining dark cosmic matter onto mortal lands.'
      ]
    }
  ];
}

export class BestiaryLoreEntries {
  public static readonly ENTRIES: Record<string, string> = {
    undead: 'Undead creatures are animated through necrotic leylines that prevent souls from ascending to the celestial realm.',
    demons: 'Born from molten sulfur and primal rage, demons feed on mortal fear and leave scorched earth in their wake.',
    aberrations: 'Cosmic parasites from beyond the stars whose geometries defy three-dimensional mortal comprehension.'
  };
}
