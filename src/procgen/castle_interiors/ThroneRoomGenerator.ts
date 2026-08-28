/**
 * ThroneRoomGenerator.ts & RoyalLibraryGenerator.ts
 * Procedural Grand Throne Room Dais and Multi-tier Royal Library Architectures.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export class ThroneRoomGenerator {
  public static generateThroneRoom(width: number = 16, height: number = 20): RoomProp[] {
    const props: RoomProp[] = [];

    // 1. Royal Throne on Dais at North End
    props.push({ type: 'prop_royal_gold_throne', position: new Vector2(width * 0.5, 3), rotation: 0 });

    // 2. Ceremonial Knight Statues flanking the throne
    props.push({ type: 'prop_knight_statue', position: new Vector2(width * 0.5 - 3, 3), rotation: 0 });
    props.push({ type: 'prop_knight_statue', position: new Vector2(width * 0.5 + 3, 3), rotation: 0 });

    // 3. Red Velvet Carpet Runner down the central aisle
    for (let y = 4; y < height - 2; y += 2) {
      props.push({ type: 'prop_velvet_carpet_tile', position: new Vector2(width * 0.5, y), rotation: 0 });
    }

    // 4. Marble Columns flanking the aisle
    for (let y = 5; y < height - 3; y += 4) {
      props.push({ type: 'prop_marble_column', position: new Vector2(width * 0.5 - 4, y), rotation: 0 });
      props.push({ type: 'prop_marble_column', position: new Vector2(width * 0.5 + 4, y), rotation: 0 });
    }

    return props;
  }
}

export class RoyalLibraryGenerator {
  public static generateLibrary(width: number = 14, height: number = 14): RoomProp[] {
    const props: RoomProp[] = [];

    // 1. Towering Bookshelves along East and West walls
    for (let y = 2; y < height - 2; y += 3) {
      props.push({ type: 'prop_tall_bookshelf', position: new Vector2(2, y), rotation: Math.PI * 0.5 });
      props.push({ type: 'prop_tall_bookshelf', position: new Vector2(width - 2, y), rotation: -Math.PI * 0.5 });
    }

    // 2. Center Astrolabe and Celestial Armillary Sphere
    props.push({ type: 'prop_celestial_armillary_sphere', position: new Vector2(width * 0.5, height * 0.5), rotation: 0 });

    // 3. Scholar Reading Desks
    props.push({ type: 'prop_reading_lectern', position: new Vector2(width * 0.5 - 2, height * 0.5 + 3), rotation: 0 });
    props.push({ type: 'prop_reading_lectern', position: new Vector2(width * 0.5 + 2, height * 0.5 + 3), rotation: 0 });

    return props;
  }
}
