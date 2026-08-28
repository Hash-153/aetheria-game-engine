/**
 * AcousticCanyonsGenerator.ts & HelmholtzResonanceAndDopplerAcousticPhysics.ts
 * Procedural Echoing Acoustic Canyons, Helmholtz Resonance, and Sabine Reverberation Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface ResonantPipeNode {
  position: Vector3;
  pipeLengthMeters: number;
  fundamentalFrequencyHz: number;
  acousticQFactor: number;
}

export class AcousticCanyonsGenerator {
  public static generateCanyons(pipeCount: number = 8): {
    pipes: ResonantPipeNode[];
    props: RoomProp[];
  } {
    const pipes: ResonantPipeNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Giant Tuning Fork Pillar
    props.push({ type: 'prop_giant_quartz_tuning_fork', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < pipeCount; i++) {
      const angle = (i / pipeCount) * Math.PI * 2;
      const r = 25.0 + (i % 3) * 10.0;
      const pos = new Vector3(Math.cos(angle) * r, -35.0, Math.sin(angle) * r);
      const length = 4.0 + (i % 4) * 2.0;

      pipes.push({
        position: pos,
        pipeLengthMeters: length,
        fundamentalFrequencyHz: 343.0 / (2.0 * length), // Open pipe fundamental: f = v / (2L)
        acousticQFactor: 45.0 + (i % 3) * 15.0
      });

      props.push({ type: 'prop_hollow_stalactite_organ_pipe', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_sound_dampening_moss_bed', position: { x: pos.x + 3, y: pos.z } as any, rotation: 0 });
    }

    return { pipes, props };
  }
}

export class HelmholtzResonanceAndDopplerAcousticPhysics {
  /** Computes Helmholtz resonator frequency: f = (v / (2 * pi)) * sqrt(A / (V * L_eff)) */
  public static computeHelmholtzFrequencyHz(
    neckAreaM2: number = 0.05,
    cavityVolumeM3: number = 1.2,
    neckLengthMeters: number = 0.4,
    soundSpeedMps: number = 343.0
  ): number {
    return (soundSpeedMps / (2.0 * Math.PI)) * Math.sqrt(neckAreaM2 / (cavityVolumeM3 * neckLengthMeters));
  }

  /** Computes Sabine reverberation time (RT60): RT60 = 0.161 * V / A_absorption */
  public static computeSabineReverberationTimeSec(cavityVolumeM3: number = 5000.0, totalAbsorptionSabins: number = 250.0): number {
    return (0.161 * cavityVolumeM3) / Math.max(1.0, totalAbsorptionSabins);
  }
}
