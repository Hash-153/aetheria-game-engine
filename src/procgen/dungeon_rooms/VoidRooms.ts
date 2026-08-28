/**
 * VoidRooms.ts
 * Procedural room presets and decorators for Void-themed dimensional dungeons.
 */

import { RoomProp } from '../grammar/RoomDecorator';

export class VoidRooms {
  public static getVoidRoomProps(): RoomProp[] {
    return [
      { type: 'prop_void_rift', position: { x: 0, y: 0 } as any, rotation: 0 },
      { type: 'prop_anti_matter_pillar', position: { x: -4, y: 4 } as any, rotation: 45 },
      { type: 'prop_anti_matter_pillar', position: { x: 4, y: -4 } as any, rotation: 45 }
    ];
  }
}
