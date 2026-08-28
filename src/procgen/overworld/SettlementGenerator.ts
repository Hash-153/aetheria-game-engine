/**
 * SettlementGenerator.ts
 * Procedural Generator for Walled Royal Capitals, Coastal Harbors, Mining Camps, and Outposts.
 */

import { Vector2 } from '../../core/math/Vector2';
import { MathUtils } from '../../core/math/MathUtils';

export enum SettlementTier {
  HAMLET,
  VILLAGE,
  TOWN,
  FORTIFIED_CITY,
  ROYAL_CAPITAL
}

export interface SettlementData {
  id: string;
  name: string;
  tier: SettlementTier;
  population: number;
  hasMarket: boolean;
  hasBlacksmith: boolean;
  hasGuildHall: boolean;
  position: Vector2;
}

export class SettlementGenerator {
  private static cityPrefixes = ['Valen', 'High', 'Sun', 'Iron', 'Storm', 'Silver', 'Black', 'Oak', 'Winter'];
  private static citySuffixes = ['guard', 'haven', 'crest', 'hold', 'port', 'dale', 'vale', 'keep', 'wick'];

  public static generateSettlement(pos: Vector2, tier: SettlementTier = SettlementTier.TOWN): SettlementData {
    const p = this.cityPrefixes[MathUtils.randomInt(0, this.cityPrefixes.length - 1)];
    const s = this.citySuffixes[MathUtils.randomInt(0, this.citySuffixes.length - 1)];
    const cityName = `${p}${s}`;

    let population = 500;
    if (tier === SettlementTier.ROYAL_CAPITAL) population = 25000;
    else if (tier === SettlementTier.FORTIFIED_CITY) population = 10000;
    else if (tier === SettlementTier.VILLAGE) population = 200;

    return {
      id: 'settlement_' + cityName.toLowerCase(),
      name: cityName,
      tier,
      population,
      hasMarket: tier >= SettlementTier.VILLAGE,
      hasBlacksmith: tier >= SettlementTier.TOWN,
      hasGuildHall: tier >= SettlementTier.FORTIFIED_CITY,
      position: pos.clone()
    };
  }
}
