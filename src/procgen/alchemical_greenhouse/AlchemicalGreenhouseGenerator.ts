/**
 * AlchemicalGreenhouseGenerator.ts & GreenhouseThermodynamicsAndHumidityPhysics.ts
 * Procedural Alchemical Greenhouses, Stained Glass Domes, and Solar Humidity Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface GreenhouseBed {
  position: Vector2;
  plantSpecies: string;
  isCarnivorous: boolean;
  sporeToxicityLevel: number;
}

export class AlchemicalGreenhouseGenerator {
  public static generateGreenhouse(gridSize: number = 6): {
    beds: GreenhouseBed[];
    props: RoomProp[];
  } {
    const beds: GreenhouseBed[] = [];
    const props: RoomProp[] = [];

    // Grand Central Distillation Alembic in center
    props.push({ type: 'prop_grand_alembic_distillery', position: new Vector2(0, 0), rotation: 0 });

    const plants = ['Ghost-Lotus', 'Nocturnal Orchid', 'Mandrake Root', 'Poison Pitcher Plant'];

    for (let x = -gridSize; x <= gridSize; x += 4) {
      for (let y = -gridSize; y <= gridSize; y += 4) {
        if (x === 0 && y === 0) continue;

        const pIdx = Math.abs(x + y) % plants.length;
        beds.push({
          position: new Vector2(x * 5, y * 5),
          plantSpecies: plants[pIdx],
          isCarnivorous: pIdx === 3,
          sporeToxicityLevel: (pIdx + 1) * 20
        });

        props.push({ type: 'prop_hydroponic_grow_bed', position: new Vector2(x * 5, y * 5), rotation: 0 });
      }
    }

    return { beds, props };
  }
}

export class GreenhouseThermodynamicsAndHumidityPhysics {
  /** Computes saturated vapor pressure via Magnus formula: e_s = 6.1078 * exp((17.27 * T) / (T + 237.3)) (in hPa) */
  public static computeSaturatedVaporPressureHPa(tempCelsius: number): number {
    return 6.1078 * Math.exp((17.27 * tempCelsius) / (tempCelsius + 237.3));
  }

  /** Computes solar radiation heat gain in greenhouse: Q_solar = I_sun * Transmittance * GlassArea */
  public static computeSolarHeatGainWatts(
    solarIrradianceWm2: number = 800.0,
    glassTransmittance: number = 0.85,
    glassAreaM2: number = 350.0
  ): number {
    return solarIrradianceWm2 * glassTransmittance * glassAreaM2;
  }
}
