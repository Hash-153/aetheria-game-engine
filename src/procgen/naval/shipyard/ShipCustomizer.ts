/**
 * ShipCustomizer.ts & NavalCargoAndTradeRoutes.ts
 * Shipyard Customization (Figureheads, Hull Woods, Sail Colors) and Dynamic Ocean Cargo Trading Economy.
 */

export interface Figurehead {
  id: string;
  name: string;
  bonusSpeedPct: number;
  bonusRammingDamagePct: number;
}

export interface HullWoodType {
  id: string;
  name: string;
  armorBonusPct: number;
  weightPenaltyPct: number;
}

export class ShipCustomizer {
  public static readonly FIGUREHEADS: Figurehead[] = [
    { id: 'fig_golden_mermaid', name: 'Golden Mermaid Figurehead', bonusSpeedPct: 0.1, bonusRammingDamagePct: 0.0 },
    { id: 'fig_dragon_head', name: 'Roaring Crimson Dragonhead', bonusSpeedPct: 0.0, bonusRammingDamagePct: 0.35 },
    { id: 'fig_iron_ram', name: 'Reinforced Iron Battering Ram', bonusSpeedPct: -0.05, bonusRammingDamagePct: 0.6 }
  ];

  public static readonly WOOD_TYPES: HullWoodType[] = [
    { id: 'wood_oak', name: 'Standard Mountain Oak', armorBonusPct: 0.0, weightPenaltyPct: 0.0 },
    { id: 'wood_ironwood', name: 'Heavy Ironwood Timber', armorBonusPct: 0.35, weightPenaltyPct: 0.15 },
    { id: 'wood_ghost_cedar', name: 'Ethereal Ghost Cedar', armorBonusPct: 0.1, weightPenaltyPct: -0.1 }
  ];
}

export interface TradeGood {
  id: string;
  name: string;
  basePrice: number;
  weight: number;
}

export interface PortTradeStation {
  portId: string;
  portName: string;
  supplyDemandMultiplier: Record<string, number>; // itemId -> price multiplier (e.g. 1.4 for high demand)
}

export class NavalCargoAndTradeRoutes {
  public static readonly TRADE_GOODS: TradeGood[] = [
    { id: 'cargo_spices', name: 'Exotic Crimson Spices', basePrice: 80, weight: 5 },
    { id: 'cargo_silk', name: 'Valen Royal Silk', basePrice: 120, weight: 3 },
    { id: 'cargo_astral_ore', name: 'Astral Ingot Crates', basePrice: 200, weight: 20 }
  ];

  public static computeCargoValue(goodId: string, quantity: number, port: PortTradeStation): number {
    const good = this.TRADE_GOODS.find(g => g.id === goodId);
    if (!good) return 0;

    const mult = port.supplyDemandMultiplier[goodId] || 1.0;
    return Math.round(good.basePrice * mult * quantity);
  }
}
