/**
 * WeatherSystem.ts
 * Environmental weather simulation (Clear, Rain, Snow, Fog, Ashfall).
 */

import { Color } from '../../core/math/Color';

export enum WeatherType {
  CLEAR,
  RAIN,
  THUNDERSTORM,
  SNOW,
  FOG,
  ASHFALL
}

export class WeatherSystem {
  public currentWeather: WeatherType = WeatherType.CLEAR;
  public weatherDuration: number = 180; // Seconds
  public timer: number = 180;

  public getWeatherTint(): Color {
    switch (this.currentWeather) {
      case WeatherType.CLEAR:
        return new Color(1, 1, 1, 1);
      case WeatherType.RAIN:
        return new Color(0.7, 0.8, 0.9, 1);
      case WeatherType.THUNDERSTORM:
        return new Color(0.4, 0.45, 0.6, 1);
      case WeatherType.SNOW:
        return new Color(0.9, 0.95, 1.0, 1);
      case WeatherType.FOG:
        return new Color(0.8, 0.8, 0.85, 1);
      case WeatherType.ASHFALL:
        return new Color(0.8, 0.6, 0.5, 1);
    }
  }

  public update(deltaTime: number): void {
    this.timer -= deltaTime;
    if (this.timer <= 0) {
      this.timer = this.weatherDuration;
      // Cycle to random weather
      const types = [WeatherType.CLEAR, WeatherType.RAIN, WeatherType.THUNDERSTORM, WeatherType.FOG];
      this.currentWeather = types[Math.floor(Math.random() * types.length)];
    }
  }
}
