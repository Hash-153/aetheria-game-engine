/**
 * GlacialRooms.ts & VoidRooms.ts
 * Room Blueprints for Frozen Spire Arenas and Eldritch Void Singularities.
 */

import { RoomBlueprintData } from './CryptRooms';

export class GlacialRooms {
  public static readonly ROOMS: RoomBlueprintData[] = [
    {
      id: 'frost_ice_grotto',
      name: 'Cavern of the Glacial Heart',
      width: 12,
      height: 12,
      tileLayout: [
        '############',
        '#..........#',
        '#..******..#',
        '#..******..#',
        '#....##....#',
        '#....##....#',
        '#..........#',
        '############'
      ],
      monsterSpawns: [
        { type: 'mon_frost_golem', x: 6, y: 6 },
        { type: 'elm_tempest_monarch', x: 6, y: 3 }
      ],
      chestSpawns: [{ tier: 'Legendary', x: 6, y: 1 }]
    }
  ];
}

export class VoidRooms {
  public static readonly ROOMS: RoomBlueprintData[] = [
    {
      id: 'void_singularity_chamber',
      name: 'Epicenter of the Fractured Cosmos',
      width: 16,
      height: 16,
      tileLayout: [
        '################',
        '#..............#',
        '#....######....#',
        '#...#......#...#',
        '#..#...**...#..#',
        '#..#...**...#..#',
        '#...#......#...#',
        '#....######....#',
        '#..............#',
        '################'
      ],
      monsterSpawns: [
        { type: 'ab_cthulhoid_ancient', x: 8, y: 8 },
        { type: 'ab_mind_reaver', x: 4, y: 4 },
        { type: 'ab_mind_reaver', x: 12, y: 12 }
      ],
      chestSpawns: [{ tier: 'Mythic', x: 8, y: 2 }]
    }
  ];
}
