/**
 * ZoneChronicles.ts
 * Encyclopedia of the 12 Continental Realms of Aetheria.
 */

import { WeatherType } from '../world/WeatherSystem';

export interface RealmZoneInfo {
  id: string;
  name: string;
  recommendedLevel: number;
  weather: WeatherType;
  ambientBGM: string;
  lore: string;
}

export class ZoneChronicles {
  public static readonly REALMS: RealmZoneInfo[] = [
    {
      id: 'zone_valen_catacombs',
      name: 'Catacombs of Valen',
      recommendedLevel: 1,
      weather: WeatherType.FOG,
      ambientBGM: 'bgm_catacombs_ambient',
      lore: 'Subterranean limestone tombs dating back to the First Era. Necrotic leylines keep ancient cryptkeepers in perpetual undeath.'
    },
    {
      id: 'zone_molten_caldera',
      name: 'The Molten Caldera of Ignis',
      recommendedLevel: 15,
      weather: WeatherType.ASHFALL,
      ambientBGM: 'bgm_molten_depths',
      lore: 'Volcanic magma lakes that churn with primordial elemental fury. Home to demon generals and flame salamanders.'
    },
    {
      id: 'zone_glacial_citadel',
      name: 'Frostpeak Glacial Citadel',
      recommendedLevel: 30,
      weather: WeatherType.SNOW,
      ambientBGM: 'bgm_glacial_echoes',
      lore: 'Towering spires of blue glacier ice carved by ancient giants, where frost spirits freeze any unwary wanderers solid.'
    },
    {
      id: 'zone_void_sanctum',
      name: 'The Abyssal Void Rift',
      recommendedLevel: 50,
      weather: WeatherType.THUNDERSTORM,
      ambientBGM: 'bgm_void_rifts',
      lore: 'The dimensional epicenter of the Shattering where spacetime unravels into raw gravitational anomalies.'
    }
  ];

  public static getZone(id: string): RealmZoneInfo | undefined {
    return this.REALMS.find(z => z.id === id);
  }
}
