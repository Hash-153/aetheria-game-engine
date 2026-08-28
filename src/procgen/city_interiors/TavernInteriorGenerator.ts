/**
 * TavernInteriorGenerator.ts & BlacksmithShopGenerator.ts
 * Procedural Interior Layout and Prop Placement for Medieval City Buildings.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export class TavernInteriorGenerator {
  public static generateTavern(width: number = 14, height: number = 10): RoomProp[] {
    const props: RoomProp[] = [];

    // 1. Long Oak Bar Counter on the north wall
    for (let x = 3; x < width - 3; x += 2) {
      props.push({ type: 'prop_bar_counter', position: new Vector2(x, 2), rotation: 0 });
      props.push({ type: 'prop_bar_stool', position: new Vector2(x, 3), rotation: 0 });
    }

    // 2. Stone Hearth Fireplace on the west wall
    props.push({ type: 'prop_stone_fireplace', position: new Vector2(1, height * 0.5), rotation: Math.PI * 0.5 });

    // 3. Dining Tables and Chairs
    for (let x = 3; x < width - 3; x += 4) {
      props.push({ type: 'prop_round_table', position: new Vector2(x, 6), rotation: 0 });
      props.push({ type: 'prop_wooden_chair', position: new Vector2(x - 1, 6), rotation: 0 });
      props.push({ type: 'prop_wooden_chair', position: new Vector2(x + 1, 6), rotation: Math.PI });
    }

    return props;
  }
}

export class BlacksmithShopGenerator {
  public static generateShop(width: number = 10, height: number = 8): RoomProp[] {
    const props: RoomProp[] = [];

    // 1. Master Forging Anvil in Center
    props.push({ type: 'prop_heavy_anvil', position: new Vector2(width * 0.5, height * 0.5), rotation: 0 });

    // 2. Coal Blast Furnace on East Wall
    props.push({ type: 'prop_blast_furnace', position: new Vector2(width - 2, height * 0.5), rotation: -Math.PI * 0.5 });

    // 3. Water Quenching Trough
    props.push({ type: 'prop_water_trough', position: new Vector2(width * 0.5, height * 0.5 + 2), rotation: 0 });

    // 4. Weapon Display Rack
    props.push({ type: 'prop_weapon_rack', position: new Vector2(2, 2), rotation: 0 });

    return props;
  }
}
