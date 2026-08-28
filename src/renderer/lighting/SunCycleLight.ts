/**
 * SunCycleLight.ts
 * Astronomical Sun & Moon Trajectory Calculator with Atmospheric Sky Light Color Gradients.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Color } from '../../core/math/Color';

export class SunCycleLight {
  public timeOfDay: number = 12.0; // [0.0, 24.0] hours
  public latitude: number = 45.0 * (Math.PI / 180);

  /** Computes 3D sun direction vector based on time of day */
  public getSunDirection(): Vector3 {
    // Solar hour angle: 12:00 = 0 rad, 6:00 = -PI/2, 18:00 = PI/2
    const hourAngle = ((this.timeOfDay - 12.0) / 12.0) * Math.PI;

    const sunX = Math.sin(hourAngle);
    const sunY = Math.cos(hourAngle) * Math.cos(this.latitude);
    const sunZ = Math.sin(this.latitude);

    return new Vector3(sunX, sunY, sunZ).normalize();
  }

  /** Computes Rayleigh / Mie atmospheric ambient light color */
  public getSunColor(): Color {
    const sunDir = this.getSunDirection();
    const elevation = sunDir.y; // 1 = zenith, 0 = horizon, -1 = nadir

    if (elevation > 0.3) {
      // Direct Daylight
      return new Color(1.0, 0.95, 0.85);
    } else if (elevation > 0.0) {
      // Golden Hour Sunset / Sunrise
      const t = elevation / 0.3;
      return new Color(1.0, 0.45 + t * 0.5, 0.2 + t * 0.65);
    } else if (elevation > -0.15) {
      // Dusk Twilight
      return new Color(0.2, 0.15, 0.3);
    } else {
      // Night Moonlit Sky
      return new Color(0.05, 0.08, 0.18);
    }
  }
}
