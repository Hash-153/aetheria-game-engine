/**
 * TitanFoundryGenerator.ts & MoltenMetalFluidPhysics.ts
 * Procedural Industrial Blast Furnaces, Molten Lava Aqueducts, and Hydraulic Forging Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface SmeltingCrucible {
  position: Vector2;
  capacityLiters: number;
  moltenTemperatureCelsius: number;
  isFilled: boolean;
}

export class TitanFoundryGenerator {
  public static generateFoundry(furnaceCount: number = 4): {
    crucibles: SmeltingCrucible[];
    props: RoomProp[];
  } {
    const crucibles: SmeltingCrucible[] = [];
    const props: RoomProp[] = [];

    // Grand Hydraulic Hammer in center
    props.push({ type: 'prop_hydraulic_titan_hammer', position: new Vector2(0, 0), rotation: 0 });

    for (let i = 0; i < furnaceCount; i++) {
      const angle = (i / furnaceCount) * 2 * Math.PI;
      const pos = new Vector2(Math.cos(angle) * 35.0, Math.sin(angle) * 35.0);

      crucibles.push({
        position: pos,
        capacityLiters: 5000,
        moltenTemperatureCelsius: 1538, // Iron melting point
        isFilled: true
      });

      props.push({ type: 'prop_blast_furnace', position: pos.clone(), rotation: angle });
      props.push({ type: 'prop_molten_metal_channel', position: pos.clone().scale(0.5), rotation: angle });
    }

    return { crucibles, props };
  }
}

export class MoltenMetalFluidPhysics {
  /** Computes radiative heat loss via Stefan-Boltzmann Law: P = epsilon * sigma * A * (T^4 - T_env^4) */
  public static computeRadiantHeatLossWatts(surfaceAreaM2: number, tempCelsius: number, ambientTempC: number = 25.0): number {
    const sigma = 5.670374419e-8;
    const emissivity = 0.85; // Oxidized molten steel
    const tK = tempCelsius + 273.15;
    const tEnvK = ambientTempC + 273.15;
    return emissivity * sigma * surfaceAreaM2 * (Math.pow(tK, 4) - Math.pow(tEnvK, 4));
  }
}
