/**
 * NpcDatabase.ts
 * Encyclopedia of Town Villagers, Quest Givers, Guild Masters, and Mystic Enchanters.
 */

export interface NPCProfile {
  id: string;
  name: string;
  title: string;
  location: string;
  greeting: string;
  questIdsGiven: string[];
  shopWaresIds?: string[];
}

export class NpcDatabase {
  public static readonly NPCS: NPCProfile[] = [
    {
      id: 'npc_elder_raymond',
      name: 'Elder Raymond',
      title: 'Keeper of the Keystones',
      location: 'Valen Outpost Sanctuary',
      greeting: 'Greetings, traveler. The ancient wards grow brittle with each passing eclipse.',
      questIdsGiven: ['act1_01_awakening', 'act1_02_cleansing_flame']
    },
    {
      id: 'npc_blacksmith_torvin',
      name: 'Torvin Ironbrow',
      title: 'Master Forgefather',
      location: 'Valen Blacksmith Workshop',
      greeting: 'Need steel that won’t buckle under demon hide? You’ve come to the right anvil.',
      questIdsGiven: [],
      shopWaresIds: ['wpn_iron_broadsword', 'arm_knights_greathelm', 'mat_iron_ore']
    },
    {
      id: 'npc_alchemist_elena',
      name: 'Elena the Herbalist',
      title: 'Apothecary Scholar',
      location: 'Moonlit Alchemical Lab',
      greeting: 'Careful around the brewing cauldron—dragonroot extracts are notoriously volatile.',
      questIdsGiven: [],
      shopWaresIds: ['con_minor_health_pot', 'con_greater_health_pot', 'con_elixir_of_fury']
    }
  ];

  public static getNPC(id: string): NPCProfile | undefined {
    return this.NPCS.find(n => n.id === id);
  }
}
