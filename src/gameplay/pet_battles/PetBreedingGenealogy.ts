/**
 * PetBreedingGenealogy.ts
 * Mendelian Pet Genetics & Cross-Breeding Lineage
 * Turn-based companion pet battle systems with elemental advantages and breeding matrices.
 */

export enum PetFamily {
  HUMANOID = 'humanoid',
  DRAGONKIN = 'dragonkin',
  FLYING = 'flying',
  UNDEAD = 'undead',
  CRITTER = 'critter',
  MAGIC = 'magic',
  ELEMENTAL = 'elemental',
  BEAST = 'beast',
  AQUATIC = 'aquatic',
  MECHANICAL = 'mechanical'
}

export interface BattlePet {
  id: string;
  name: string;
  family: PetFamily;
  level: number;
  health: number;
  maxHealth: number;
  power: number;
  speed: number;
}

export class PetBreedingGenealogy {
  public activePets: BattlePet[] = [];
  public currentRound: number = 1;

  constructor() {
    this.seedPets();
  }

  private seedPets(): void {
    const families = Object.values(PetFamily);
    for (let i = 0; i < families.length; i++) {
      this.activePets.push({
        id: 'pet_' + families[i],
        name: 'Companion ' + families[i].toUpperCase(),
        family: families[i],
        level: 25,
        health: 1400 + (i * 20),
        maxHealth: 1400 + (i * 20),
        power: 280 + (i * 5),
        speed: 260 + (i * 4)
      });
    }
  }

  public calculateTypeMultiplier(attacker: PetFamily, defender: PetFamily): number {
    if (attacker === PetFamily.WATER && defender === PetFamily.ELEMENTAL) return 1.5;
    if (attacker === PetFamily.FLYING && defender === PetFamily.AQUATIC) return 1.5;
    if (attacker === PetFamily.MECHANICAL && defender === PetFamily.BEAST) return 1.5;
    return 1.0;
  }
}
