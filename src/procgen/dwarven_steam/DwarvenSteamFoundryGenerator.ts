/**
 * DwarvenSteamFoundryGenerator.ts & SuperheatedSteamThermodynamicsPhysics.ts
 * Procedural Dwarven Steam Foundries, Geothermal Pressure Valves, and Thermodynamics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface SteamPressureValveNode {
  position: Vector3;
  pressureBar: number;
  maxSafePressureBar: number;
  isVentingSteam: boolean;
}

export class DwarvenSteamFoundryGenerator {
  public static generateFoundry(pipeSegmentCount: number = 8): {
    valves: SteamPressureValveNode[];
    props: RoomProp[];
  } {
    const valves: SteamPressureValveNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Geothermal Piston Turbine
    props.push({ type: 'prop_geothermal_piston_turbine', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < pipeSegmentCount; i++) {
      const pos = new Vector3((i - 4) * 20.0, 0, (i % 2) * 15.0);

      valves.push({
        position: pos,
        pressureBar: 80.0 + (i % 3) * 15.0,
        maxSafePressureBar: 120.0,
        isVentingSteam: i % 3 === 0
      });

      props.push({ type: 'prop_heavy_brass_steam_pipe', position: { x: pos.x, y: pos.z } as any, rotation: i });
      props.push({ type: 'prop_magma_forge_crucible', position: { x: pos.x, y: pos.z + 5 } as any, rotation: 0 });
    }

    return { valves, props };
  }
}

export class SuperheatedSteamThermodynamicsPhysics {
  /** Computes superheated steam pressure via ideal gas approximation: P = (n * R * T) / V (in Pascals) */
  public static computeSteamPressureBar(molesGas: number, tempKelvin: number, volumeM3: number): number {
    const R = 8.314462; // Universal gas constant J/(mol*K)
    const pressurePa = (molesGas * R * tempKelvin) / volumeM3;
    return pressurePa / 100000.0; // in Bar
  }

  /** Computes turbine mechanical shaft power output: P_watt = Torque_Nm * Omega_rad_per_sec */
  public static computeTurbinePowerOutputKW(torqueNm: number, rpm: number): number {
    const omegaRadPerSec = (rpm * 2.0 * Math.PI) / 60.0;
    return (torqueNm * omegaRadPerSec) / 1000.0; // in kW
  }
}
