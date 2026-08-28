/**
 * DragonGraveyardGenerator.ts & FossilDigExcavationPhysics.ts
 * Procedural Dragon Bone Graveyards, Rib Cage Arches, and Stratigraphic Fossil Excavation Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface FossilExcavationSite {
  position: Vector2;
  stratumLayerDepthMeters: number;
  soilHardnessScale: number; // 1 to 10
  fossilIntegrityPct: number;
}

export class DragonGraveyardGenerator {
  public static generateGraveyard(radiusMeters: number = 75.0): {
    sites: FossilExcavationSite[];
    props: RoomProp[];
  } {
    const sites: FossilExcavationSite[] = [];
    const props: RoomProp[] = [];

    // Grand Primordial Dragon Skull in center
    props.push({ type: 'prop_giant_dragon_skull', position: new Vector2(0, 0), rotation: 0 });

    for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 4) {
      const pos = new Vector2(Math.cos(angle) * (radiusMeters * 0.6), Math.sin(angle) * (radiusMeters * 0.6));

      sites.push({
        position: pos,
        stratumLayerDepthMeters: 4.5 + Math.random() * 3.0,
        soilHardnessScale: 6.0 + Math.random() * 3.0,
        fossilIntegrityPct: 100.0
      });

      props.push({ type: 'prop_dragon_rib_arch', position: pos.clone(), rotation: angle });
      props.push({ type: 'prop_petrified_amber_boulder', position: pos.clone().add(new Vector2(4, 0)), rotation: angle });
    }

    return { sites, props };
  }
}

export class FossilDigExcavationPhysics {
  /** Computes damage to fragile fossil during excavation if pickaxe strike force is too high: D = max(0, force - threshold) */
  public static computeExcavationProgress(
    strikeForceNewtons: number,
    soilHardness: number
  ): { excavationProgressPct: number; fossilDamagePct: number } {
    const optimalForce = soilHardness * 50.0;
    const progress = Math.min(25.0, (strikeForceNewtons / optimalForce) * 15.0);

    let damage = 0;
    if (strikeForceNewtons > optimalForce * 1.4) {
      damage = Math.round(((strikeForceNewtons - optimalForce * 1.4) / optimalForce) * 20.0);
    }

    return { excavationProgressPct: progress, fossilDamagePct: damage };
  }
}
