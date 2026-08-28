/**
 * AbyssalCoralGenerator.ts & BioluminescenceLuciferinKineticsAndPhotonicsPhysics.ts
 * Procedural Bioluminescent Abyssal Corals, Luciferin-Luciferase Photonics, and Beer-Lambert Ocean Attenuation.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface LivingCoralPolypNode {
  position: Vector3;
  branchHeightMeters: number;
  bioluminescentEmissionWavelengthNm: number;
  calciteMineralHardnessScore: number;
}

export class AbyssalCoralGenerator {
  public static generateReef(coralCount: number = 8): {
    corals: LivingCoralPolypNode[];
    props: RoomProp[];
  } {
    const corals: LivingCoralPolypNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Bioluminescent Mother Polyp
    props.push({ type: 'prop_grand_bioluminescent_mother_polyp', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < coralCount; i++) {
      const angle = (i / coralCount) * Math.PI * 2;
      const r = 25.0 + (i % 3) * 10.0;
      const pos = new Vector3(Math.cos(angle) * r, -180.0, Math.sin(angle) * r);

      corals.push({
        position: pos,
        branchHeightMeters: 6.0 + (i % 3) * 3.0,
        bioluminescentEmissionWavelengthNm: 470.0 + (i % 3) * 40.0, // Cyan-blue to emerald green bioluminescence
        calciteMineralHardnessScore: 85 + (i % 2) * 10
      });

      props.push({ type: 'prop_branching_luciferin_polyp_fan', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_hydrozoan_light_emitting_bulb', position: { x: pos.x + 3, y: pos.z } as any, rotation: 0 });
    }

    return { corals, props };
  }
}

export class BioluminescenceLuciferinKineticsAndPhotonicsPhysics {
  /** Computes photon emission rate from luciferin-luciferase reaction: dN_photons/dt = QuantumYield * ReactionVelocity */
  public static computeBioluminescentPhotonEmissionRate(
    luciferinConcentrationMolar: number = 1.0e-6,
    luciferaseConcentrationMolar: number = 5.0e-8,
    quantumYieldPhi: number = 0.88,
    kCatSecInv: number = 12.5
  ): number {
    const reactionVelocityMps = kCatSecInv * luciferaseConcentrationMolar * (luciferinConcentrationMolar / (luciferinConcentrationMolar + 2.0e-6));
    const avogadroConstant = 6.02214076e23;
    return quantumYieldPhi * reactionVelocityMps * avogadroConstant;
  }

  /** Computes downwelling ocean optical irradiance attenuation via Beer-Lambert: I(z) = I_0 * exp(-K_d * z) */
  public static computeOpticalIrradianceWattsM2(
    surfaceIrradianceWattsM2: number = 500.0,
    depthMeters: number = 100.0,
    diffuseAttenuationCoeffKd: number = 0.045
  ): number {
    return surfaceIrradianceWattsM2 * Math.exp(-diffuseAttenuationCoeffKd * depthMeters);
  }
}
