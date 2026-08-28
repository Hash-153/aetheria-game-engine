/**
 * ObsidianFoundryGenerator.ts & GlassTransitionAndThermalShockFracturePhysics.ts
 * Procedural Obsidian Glass Foundries, WLF Viscosity, and Kingery Thermal Shock Fracture Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface GlassFurnaceNode {
  position: Vector3;
  furnaceTempKelvin: number;
  glassViscosityPoise: number;
  annealingLehrActive: boolean;
}

export class ObsidianFoundryGenerator {
  public static generateFoundry(furnaceCount: number = 7): {
    furnaces: GlassFurnaceNode[];
    props: RoomProp[];
  } {
    const furnaces: GlassFurnaceNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Obsidian Glass Smelting Crucible
    props.push({ type: 'prop_master_obsidian_smelting_crucible', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < furnaceCount; i++) {
      const angle = (i / furnaceCount) * Math.PI * 2;
      const r = 24.0 + (i % 3) * 10.0;
      const pos = new Vector3(Math.cos(angle) * r, -25.0, Math.sin(angle) * r);

      furnaces.push({
        position: pos,
        furnaceTempKelvin: 1650.0 + (i % 3) * 50.0,
        glassViscosityPoise: 100.0 + (i % 2) * 50.0,
        annealingLehrActive: i % 2 === 0
      });

      props.push({ type: 'prop_molten_glass_ribbon_roller', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_thermal_shock_quench_trough', position: { x: pos.x + 3, y: pos.z } as any, rotation: 0 });
    }

    return { furnaces, props };
  }
}

export class GlassTransitionAndThermalShockFracturePhysics {
  /** Computes Williams-Landel-Ferry (WLF) shift factor for glass transition viscosity: log10(a_T) = (-C1 * (T - Tg)) / (C2 + (T - Tg)) */
  public static computeWlfShiftFactor(
    tempKelvin: number = 850.0,
    glassTransitionTgK: number = 800.0,
    c1: number = 17.44,
    c2: number = 51.6
  ): number {
    const deltaT = tempKelvin - glassTransitionTgK;
    return (-c1 * deltaT) / (c2 + deltaT);
  }

  /** Computes Kingery thermal shock resistance parameter (R): R = (sigma_f * (1 - nu)) / (E * alpha) */
  public static computeThermalShockResistanceR(
    fractureStrengthPa: number = 150.0e6,
    poissonsRatioNu: number = 0.22,
    youngsModulusPa: number = 70.0e9,
    thermalExpansionCoeffAlpha: number = 9.0e-6
  ): number {
    return (fractureStrengthPa * (1.0 - poissonsRatioNu)) / (youngsModulusPa * thermalExpansionCoeffAlpha);
  }
}
