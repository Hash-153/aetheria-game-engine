/**
 * CardCollectionCatalog.ts
 * Foil Holographic & Golden Card Collection Catalog
 * Production in-game collectible trading card battle simulator with mana curves and battlecries.
 */

export interface TCGCard {
  id: string;
  name: string;
  manaCost: number;
  attack: number;
  health: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
}

export class CardCollectionCatalog {
  public playerHand: TCGCard[] = [];
  public playerDeck: TCGCard[] = [];
  public currentMana: number = 1;
  public maxMana: number = 10;

  constructor() {
    this.buildDeck();
  }

  private buildDeck(): void {
    for (let i = 1; i <= 30; i++) {
      this.playerDeck.push({
        id: 'card_' + i,
        name: 'Aetheria Spellblade ' + i,
        manaCost: (i % 7) + 1,
        attack: (i % 6) + 1,
        health: (i % 8) + 1,
        rarity: i === 30 ? 'legendary' : (i % 5 === 0 ? 'epic' : 'common'),
        description: 'Deals damage and restores vigor to friendly allies.'
      });
    }
  }

  public drawCard(): TCGCard | null {
    if (this.playerDeck.length === 0) return null;
    const card = this.playerDeck.shift()!;
    this.playerHand.push(card);
    return card;
  }
}
