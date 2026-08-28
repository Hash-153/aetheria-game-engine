/**
 * ChthonicUnderworldGenerator.ts & RiverStyxBuoyancyPhysics.ts
 * Procedural Obsidian River Styx Caverns, Ferry Docks, and Viscous Soul Fluid Dynamics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface StyxFerryDock {
  position: Vector3;
  dockName: string;
  tollObolsRequired: number;
}

export class ChthonicUnderworldGenerator {
  public static generateUnderworld(riverLengthMeters: number = 200.0): {
    docks: StyxFerryDock[];
    props: RoomProp[];
  } {
    const docks: StyxFerryDock[] = [];
    const props: RoomProp[] = [];

    // Grand Judgment Tribunal in center
    props.push({ type: 'prop_chthonic_judge_tribunal', position: { x: 0, y: 0 } as any, rotation: 0 });

    docks.push({
      position: new Vector3(-riverLengthMeters * 0.4, -1200, 0),
      dockName: 'Mortal Shore of the Living',
      tollObolsRequired: 1
    });

    docks.push({
      position: new Vector3(riverLengthMeters * 0.4, -1200, 0),
      dockName: 'Elysian Landing of the Departed',
      tollObolsRequired: 2
    });

    for (let x = -riverLengthMeters * 0.5; x <= riverLengthMeters * 0.5; x += 30.0) {
      props.push({ type: 'prop_weeping_soul_stalactite', position: { x, y: 15 } as any, rotation: 0 });
      props.push({ type: 'prop_obsidian_grave_marker', position: { x, y: -15 } as any, rotation: 0 });
    }

    return { docks, props };
  }
}

export class RiverStyxBuoyancyPhysics {
  /** Computes viscous soul fluid flow resistance: F_drag = -6 * pi * eta * r * v */
  public static computeSpectralDragForceNewtons(boatRadiusMeters: number, boatVelocityMps: number, soulDensityFactor: number = 2.5): number {
    const spectralViscosityEta = 18.5 * soulDensityFactor; // Highly viscous due to weeping spirits
    return 6.0 * Math.PI * spectralViscosityEta * boatRadiusMeters * boatVelocityMps;
  }
}
