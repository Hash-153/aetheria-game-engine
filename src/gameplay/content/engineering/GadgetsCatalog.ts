/**
 * GadgetsCatalog.ts & EngineeringTinkeringBench.ts
 * Gnomish & Goblin Mechanical Gadgets, Rocket Propulsion, and Volatility Calibration.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export interface EngineeringGadget {
  id: string;
  name: string;
  category: 'BOOTS' | 'CLOAK' | 'GOGGLES' | 'EXPLOSIVE' | 'DEVICE';
  batteryChargesMax: number;
  malfunctionChancePct: number;
  itemDef: ItemDefinition;
}

export class GadgetsCatalog {
  public static readonly GADGETS: EngineeringGadget[] = [
    {
      id: 'gdt_rocket_boots',
      name: 'Gnomish Nitro Rocket Boots',
      category: 'BOOTS',
      batteryChargesMax: 5,
      malfunctionChancePct: 0.05,
      itemDef: {
        id: 'gdt_rocket_boots_item',
        name: 'Gnomish Nitro Rocket Boots',
        description: 'Blasts the wearer forward at 300% movement speed for 4 seconds.',
        category: ItemCategory.ARMOR,
        rarity: ItemRarity.EPIC,
        maxStack: 1,
        buyPrice: 1200,
        sellPrice: 600,
        icon: '🥾🚀',
        stats: { speed: 35, defense: 45 }
      }
    },
    {
      id: 'gdt_goblin_jumper_cables',
      name: 'Goblin High-Voltage Jumper Cables',
      category: 'DEVICE',
      batteryChargesMax: 3,
      malfunctionChancePct: 0.15,
      itemDef: {
        id: 'gdt_jumper_cables_item',
        name: 'Goblin High-Voltage Jumper Cables',
        description: 'Shocks a fallen ally back to life with 50% health. 85% success rate.',
        category: ItemCategory.MISC,
        rarity: ItemRarity.RARE,
        maxStack: 1,
        buyPrice: 800,
        sellPrice: 400,
        icon: '🔋⚡'
      }
    }
  ];
}

export class EngineeringTinkeringBench {
  public static activateGadget(gadget: EngineeringGadget): { success: boolean; malfunctioned: boolean } {
    const roll = Math.random();
    if (roll < gadget.malfunctionChancePct) {
      return { success: false, malfunctioned: true }; // Catastrophic malfunction!
    }
    return { success: true, malfunctioned: false };
  }
}
