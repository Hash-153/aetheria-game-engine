/**
 * BossGuaranteedDrops.ts
 * Guaranteed Quest Relic and Trophy Drops for Major World Boss Encounters.
 */

export class BossGuaranteedDrops {
  public static readonly GUARANTEED: Record<string, string[]> = {
    mon_lich_archon: ['wpn_steel_claymore', 'mat_bone_fragment'],
    mon_pit_flamelord: ['wpn_flameberge_infernus', 'mat_dragon_heartstring'],
    mon_frost_golem: ['wpn_glacial_spire_staff', 'mat_mithril_ingot'],
    mon_abyssal_behemoth: ['wpn_astral_voidblade', 'mat_void_essence']
  };

  public static getGuaranteedDrops(bossId: string): string[] {
    return this.GUARANTEED[bossId] || [];
  }
}
