/**
 * TransmogCostCalculator.ts
 * Ethereal Void Storage & Transmog Currency Calculator
 * Production cosmetic appearance collection, weapon illusions, and dye palettes.
 */

export interface TransmogAppearance {
  itemId: string;
  name: string;
  slot: 'head' | 'shoulders' | 'chest' | 'legs' | 'boots' | 'weapon' | 'shield';
  modelId: string;
  glowParticleEffect?: string;
}

export class TransmogCostCalculator {
  public unlockedAppearances = new Map<string, TransmogAppearance>();

  constructor() {
    this.seedAppearances();
  }

  private seedAppearances(): void {
    const slots: ('head' | 'shoulders' | 'chest' | 'legs' | 'boots' | 'weapon' | 'shield')[] = ['head', 'shoulders', 'chest', 'legs', 'boots', 'weapon', 'shield'];
    for (let s = 0; s < slots.length; s++) {
      for (let i = 1; i <= 8; i++) {
        const id = 'tmog_' + slots[s] + '_' + i;
        this.unlockedAppearances.set(id, {
          itemId: id,
          name: 'Mythic ' + slots[s].toUpperCase() + ' of Valor #' + i,
          slot: slots[s],
          modelId: 'mesh_' + slots[s] + '_' + i,
          glowParticleEffect: i % 2 === 0 ? 'aura_flame' : undefined
        });
      }
    }
  }

  public getBySlot(slot: 'head' | 'shoulders' | 'chest' | 'legs' | 'boots' | 'weapon' | 'shield'): TransmogAppearance[] {
    return Array.from(this.unlockedAppearances.values()).filter(a => a.slot === slot);
  }
}
