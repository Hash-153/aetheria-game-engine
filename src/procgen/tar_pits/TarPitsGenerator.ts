/**
 * TarPitsGenerator.ts & BitumenViscoelasticityAndCombustionPhysics.ts
 * Procedural Subterranean Tar Pits, Maxwell Viscoelasticity, and Hydrocarbon Combustion Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface AsphaltCauldronNode {
  position: Vector3;
  cauldronRadiusMeters: number;
  viscosityGrade: 'HEAVY_BITUMEN' | 'SEMI_SOLID_ASPHALT' | 'FLUID_NAPHTHA';
  methaneGasPressureAtm: number;
}

export class TarPitsGenerator {
  public static generatePits(pitCount: number = 7): {
    cauldrons: AsphaltCauldronNode[];
    props: RoomProp[];
  } {
    const cauldrons: AsphaltCauldronNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Bitumen Megalodon Fossil Scaffold
    props.push({ type: 'prop_megalodon_fossil_scaffold', position: { x: 0, y: 0 } as any, rotation: 0 });

    const grades: Array<AsphaltCauldronNode['viscosityGrade']> = ['HEAVY_BITUMEN', 'SEMI_SOLID_ASPHALT', 'FLUID_NAPHTHA'];

    for (let i = 0; i < pitCount; i++) {
      const angle = (i / pitCount) * Math.PI * 2;
      const r = 22.0 + (i % 2) * 12.0;
      const pos = new Vector3(Math.cos(angle) * r, -40.0, Math.sin(angle) * r);

      cauldrons.push({
        position: pos,
        cauldronRadiusMeters: 6.0 + (i % 3) * 2.0,
        viscosityGrade: grades[i % grades.length],
        methaneGasPressureAtm: 2.5 + (i % 2) * 1.5
      });

      props.push({ type: 'prop_bubbling_asphalt_cauldron', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_pressurized_methane_vent', position: { x: pos.x + 3, y: pos.z } as any, rotation: 0 });
    }

    return { cauldrons, props };
  }
}

export class BitumenViscoelasticityAndCombustionPhysics {
  /** Computes Maxwell viscoelastic stress relaxation in heavy pitch: sigma(t) = sigma_0 * exp(-t / tau_r) */
  public static computeStressRelaxationPa(
    initialStressPa: number = 50000.0,
    timeSeconds: number = 10.0,
    relaxationTimeTauSec: number = 25.0
  ): number {
    return initialStressPa * Math.exp(-timeSeconds / relaxationTimeTauSec);
  }

  /** Computes Arrhenius combustion reaction rate for hydrocarbon flare: k = A * exp(-E_a / (R * T)) */
  public static computeArrheniusCombustionRate(
    preExpFactorA: number = 1.0e11,
    activationEnergyJoules: number = 120000.0, // 120 kJ/mol
    temperatureKelvin: number = 1100.0
  ): number {
    const R = 8.314462618; // Universal gas constant J/(mol*K)
    return preExpFactorA * Math.exp(-activationEnergyJoules / (R * temperatureKelvin));
  }
}
