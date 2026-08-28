/**
 * LavaRooms.ts
 * Detailed Room Blueprints for Volcanic Calderas, Magma Basins, and Crucible Forges.
 */

import { RoomBlueprintData } from './CryptRooms';

export class LavaRooms {
  public static readonly ROOMS: RoomBlueprintData[] = [
    {
      id: 'lava_crucible_basin',
      name: 'The Molten Crucible Basin',
      width: 14,
      height: 14,
      tileLayout: [
        '##############',
        '#............#',
        '#..~~~~~~~~..#',
        '#..~~~~~~~~..#',
        '#..~~####~~..#',
        '#..~~####~~..#',
        '#..~~####~~..#',
        '#..~~####~~..#',
        '#..~~~~~~~~..#',
        '#..~~~~~~~~..#',
        '#............#',
        '##############'
      ],
      monsterSpawns: [
        { type: 'dem_magma_juggernaut', x: 7, y: 7 },
        { type: 'dem_brimstone_imp', x: 2, y: 2 },
        { type: 'dem_brimstone_imp', x: 11, y: 2 }
      ],
      chestSpawns: [{ tier: 'Mythic', x: 7, y: 1 }]
    },
    {
      id: 'lava_bridge_crossing',
      name: 'Narrow Basalt Bridge Over Inferno',
      width: 8,
      height: 16,
      tileLayout: [
        '########',
        '#......#',
        '#~~..~~#',
        '#~~..~~#',
        '#~~..~~#',
        '#~~..~~#',
        '#~~..~~#',
        '#~~..~~#',
        '#~~..~~#',
        '#~~..~~#',
        '#~~..~~#',
        '#~~..~~#',
        '#......#',
        '########'
      ],
      monsterSpawns: [
        { type: 'dem_hellhound', x: 4, y: 5 },
        { type: 'dem_hellhound', x: 4, y: 10 }
      ],
      chestSpawns: []
    }
  ];
}
