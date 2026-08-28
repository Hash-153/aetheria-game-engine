/**
 * CatacombVaultGenerator.ts & MummyCurseTrap.ts
 * Procedural Crypt Catacombs, Stone Sarcophagi Placements, and Mummy Scarab Swarm Traps.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export class CatacombVaultGenerator {
  public static generateVault(width: number = 12, height: number = 16): RoomProp[] {
    const props: RoomProp[] = [];

    // 1. Pharaoh Sarcophagus at North Altar
    props.push({ type: 'prop_ornate_sarcophagus', position: new Vector2(width * 0.5, 2), rotation: 0 });

    // 2. Funerary Urns flanking the altar
    props.push({ type: 'prop_canopic_urn', position: new Vector2(width * 0.5 - 2, 2), rotation: 0 });
    props.push({ type: 'prop_canopic_urn', position: new Vector2(width * 0.5 + 2, 2), rotation: 0 });

    // 3. Wall Sarcophagi in Alcoves along East and West walls
    for (let y = 5; y < height - 2; y += 4) {
      props.push({ type: 'prop_wall_sarcophagus', position: new Vector2(1, y), rotation: Math.PI * 0.5 });
      props.push({ type: 'prop_wall_sarcophagus', position: new Vector2(width - 1, y), rotation: -Math.PI * 0.5 });
    }

    // 4. Desecrated Bone Piles in Corners
    props.push({ type: 'prop_bone_pile', position: new Vector2(2, height - 2), rotation: 0 });
    props.push({ type: 'prop_bone_pile', position: new Vector2(width - 2, height - 2), rotation: 0 });

    return props;
  }
}

export class MummyCurseTrap {
  public static readonly SCARAB_SWARM = {
    swarmSize: 12,
    damagePerScarab: 15,
    curseDurationSec: 10,
    curseHealingReductionPct: 0.5
  };
}
