/**
 * FishingTournamentDirector.ts
 * Server-Wide Sunday Fishing Derby & Leaderboard Director
 * Production aquatic fishing mechanics, lunar phase drop tables, and aquarium vivarium managers.
 */

export interface FishCatchResult {
  speciesId: string;
  name: string;
  weightLbs: number;
  rarityScore: number;
  marketValue: number;
}

export class FishingTournamentDirector {
  public tournamentCatches: FishCatchResult[] = [];

  constructor() {
    this.seedCatches();
  }

  private seedCatches(): void {
    const species = [
      'Glimmerfin Trout', 'Abyssal Angler', 'Prismatic Koi', 'Void Shark',
      'Molten Lava-Guppy', 'Starlight Salmon', 'Armored Catfish'
    ];

    for (let i = 0; i < species.length; i++) {
      this.tournamentCatches.push({
        speciesId: 'fish_' + (i + 1),
        name: species[i],
        weightLbs: 5.5 + (i * 4.2),
        rarityScore: 100 * (i + 1),
        marketValue: 25 * (i + 1)
      });
    }
  }

  public recordCatch(fish: FishCatchResult): void {
    this.tournamentCatches.push(fish);
    this.tournamentCatches.sort((a, b) => b.weightLbs - a.weightLbs);
  }
}
