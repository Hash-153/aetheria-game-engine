/**
 * CryptRooms.ts
 * Detailed Room Blueprints for Undead Catacombs & Ancient Crypts.
 */

export interface RoomBlueprintData {
  id: string;
  name: string;
  width: number;
  height: number;
  tileLayout: string[];
  monsterSpawns: Array<{ type: string; x: number; y: number }>;
  chestSpawns: Array<{ tier: string; x: number; y: number }>;
}

export class CryptRooms {
  public static readonly ROOMS: RoomBlueprintData[] = [
    {
      id: 'crypt_sarcophagus_chamber',
      name: 'Chamber of the Restless High Priests',
      width: 10,
      height: 10,
      tileLayout: [
        '##########',
        '#........#',
        '#..[==]..#',
        '#........#',
        '#..[==]..#',
        '#........#',
        '#..[==]..#',
        '#........#',
        '#........#',
        '##########'
      ],
      monsterSpawns: [
        { type: 'und_mummy_guardian', x: 5, y: 3 },
        { type: 'und_skeleton_warrior', x: 2, y: 5 },
        { type: 'und_skeleton_warrior', x: 7, y: 5 }
      ],
      chestSpawns: [{ tier: 'Rare', x: 5, y: 1 }]
    },
    {
      id: 'crypt_spike_corridor',
      name: 'Trapped Hall of Whispering Blades',
      width: 6,
      height: 14,
      tileLayout: [
        '######',
        '#....#',
        '#.^^.#',
        '#....#',
        '#.^^.#',
        '#....#',
        '#.^^.#',
        '#....#',
        '#.^^.#',
        '#....#',
        '#.^^.#',
        '#....#',
        '#....#',
        '######'
      ],
      monsterSpawns: [
        { type: 'und_crypt_crawler', x: 3, y: 6 },
        { type: 'und_crypt_crawler', x: 3, y: 10 }
      ],
      chestSpawns: []
    },
    {
      id: 'crypt_lich_altar',
      name: 'Altar of the Dark Leyline',
      width: 12,
      height: 12,
      tileLayout: [
        '############',
        '#..........#',
        '#..##..##..#',
        '#..##..##..#',
        '#....**....#',
        '#...****...#',
        '#...****...#',
        '#....**....#',
        '#..##..##..#',
        '#..##..##..#',
        '#..........#',
        '############'
      ],
      monsterSpawns: [
        { type: 'und_lich_lord', x: 6, y: 6 },
        { type: 'und_death_knight', x: 4, y: 8 },
        { type: 'und_death_knight', x: 8, y: 8 }
      ],
      chestSpawns: [{ tier: 'Legendary', x: 6, y: 2 }]
    }
  ];
}
