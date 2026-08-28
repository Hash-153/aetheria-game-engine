/**
 * AstralStarforgeGenerator.ts & StellarNucleosynthesisAndPlasmaFusionPhysics.ts
 * Procedural Astral Starforges, Lawson Fusion Criterion, and Stellar Nucleosynthesis Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface StellarAccretionRingNode {
  position: Vector3;
  ringRadiusMeters: number;
  plasmaCoreTempKelvin: number;
  magneticFieldTesla: number;
}

export class AstralStarforgeGenerator {
  public static generateStarforge(ringCount: number = 8): {
    rings: StellarAccretionRingNode[];
    props: RoomProp[];
  } {
    const rings: StellarAccretionRingNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Supernova Anvil Core
    props.push({ type: 'prop_supernova_stellar_core_anvil', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < ringCount; i++) {
      const angle = (i / ringCount) * Math.PI * 2;
      const r = 30.0 + (i % 3) * 15.0;
      const pos = new Vector3(Math.cos(angle) * r, 50.0 + (i % 2) * 20.0, Math.sin(angle) * r);

      rings.push({
        position: pos,
        ringRadiusMeters: 8.0 + (i % 3) * 4.0,
        plasmaCoreTempKelvin: 1.5e7 + (i % 3) * 1.0e6, // 15 million Kelvin stellar fusion core
        magneticFieldTesla: 12.0 + (i % 2) * 6.0
      });

      props.push({ type: 'prop_toroidal_magnetic_confinement_coil', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_gravitational_singularity_containment_pylon', position: { x: pos.x + 4, y: pos.z } as any, rotation: 0 });
    }

    return { rings, props };
  }
}

export class StellarNucleosynthesisAndPlasmaFusionPhysics {
  /** Computes Lawson Criterion for magnetic confinement thermonuclear fusion: (n * tau_E) >= 12 * k_B * T / (<sigma_v> * E_ch) */
  public static computeLawsonTripleProduct(
    ionDensityM3: number = 1.0e20,
    tempKelvin: number = 1.5e8, // ~15 keV in fusion
    confinementTimeSec: number = 3.5
  ): number {
    const kBoltzmann = 1.380649e-23;
    const tempKeV = (kBoltzmann * tempKelvin) / 1.602176634e-16;
    return ionDensityM3 * tempKeV * confinementTimeSec;
  }

  /** Computes Chandrasekhar gravitational mass limit in solar masses: M_ch = (omega_3_0 / 4 * pi) * ((h_bar * c) / G)^(3/2) * (1 / (mu_e * m_u))^2 */
  public static computeChandrasekharLimitSolarMasses(electronFractionMuE: number = 2.0): number {
    // For standard electron-degenerate matter with mu_e = 2.0 (carbon/oxygen core), M_ch ~= 1.44 M_sun
    return 5.83 / Math.pow(electronFractionMuE, 2);
  }
}
