/**
 * DayNightCycle.ts
 * 24-hour in-game circadian rhythm with ambient lighting gradient progression.
 */

import { Color } from '../../core/math/Color';

export class DayNightCycle {
  public timeOfDay: number = 8.0; // In hours [0, 24]
  public timeSpeed: number = 0.1;  // Hours per real-time second

  public update(deltaTime: number): void {
    this.timeOfDay = (this.timeOfDay + deltaTime * this.timeSpeed) % 24;
  }

  public getAmbientLight(): Color {
    // Dawn (5-7)
    if (this.timeOfDay >= 5 && this.timeOfDay < 7) {
      const t = (this.timeOfDay - 5) / 2;
      return Color.lerp(new Color(0.1, 0.1, 0.2, 0.9), new Color(0.8, 0.6, 0.5, 0.3), t);
    }
    // Day (7-18)
    if (this.timeOfDay >= 7 && this.timeOfDay < 18) {
      return new Color(1, 1, 1, 0.0); // Full sunlight (no darkness)
    }
    // Dusk (18-20)
    if (this.timeOfDay >= 18 && this.timeOfDay < 20) {
      const t = (this.timeOfDay - 18) / 2;
      return Color.lerp(new Color(0.8, 0.5, 0.4, 0.3), new Color(0.1, 0.1, 0.2, 0.9), t);
    }
    // Night (20-5)
    return new Color(0.05, 0.05, 0.12, 0.92); // Deep night darkness
  }
}
