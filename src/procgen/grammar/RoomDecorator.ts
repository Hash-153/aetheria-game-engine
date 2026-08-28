/**
 * RoomDecorator.ts & DungeonThemeDecorator.ts
 * Procedural Prop Placement and Stylistic Room Theming.
 */

import { Vector2 } from '../../core/math/Vector2';
import { MathUtils } from '../../core/math/MathUtils';

export interface RoomProp {
  type: string;
  position: Vector2;
  rotation: number;
}

export class RoomDecorator {
  public static decorate(
    roomX: number,
    roomY: number,
    roomWidth: number,
    roomHeight: number,
    theme: string
  ): RoomProp[] {
    const props: RoomProp[] = [];

    // 1. Torches along the north and south walls
    for (let x = roomX + 2; x < roomX + roomWidth - 2; x += 4) {
      props.push({ type: 'prop_wall_torch', position: new Vector2(x, roomY + 0.5), rotation: 0 });
      props.push({ type: 'prop_wall_torch', position: new Vector2(x, roomY + roomHeight - 0.5), rotation: Math.PI });
    }

    // 2. Centerpiece (Chandelier / Stone Altar / Fountain)
    const centerX = roomX + roomWidth * 0.5;
    const centerY = roomY + roomHeight * 0.5;
    props.push({
      type: theme === 'LAVA' ? 'prop_molten_font' : 'prop_stone_altar',
      position: new Vector2(centerX, centerY),
      rotation: 0
    });

    // 3. Corner Barrels & Crates
    const corners = [
      new Vector2(roomX + 1.5, roomY + 1.5),
      new Vector2(roomX + roomWidth - 1.5, roomY + 1.5),
      new Vector2(roomX + 1.5, roomY + roomHeight - 1.5),
      new Vector2(roomX + roomWidth - 1.5, roomY + roomHeight - 1.5)
    ];

    for (const c of corners) {
      if (Math.random() > 0.3) {
        props.push({
          type: Math.random() > 0.5 ? 'prop_wooden_crate' : 'prop_clay_urn',
          position: c,
          rotation: MathUtils.randomRange(0, Math.PI * 2)
        });
      }
    }

    return props;
  }
}
