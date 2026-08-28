/**
 * ArchaeologyMuseumManager.ts
 * Realm-Wide Archaeology Museum Donations, Exhibition Wing Unlocks, and Curator Dividends.
 */

export interface MuseumWing {
  wingId: string;
  wingName: string;
  donatedFossilCount: number;
  targetFossilsRequired: number;
  isUnlocked: boolean;
}

export class ArchaeologyMuseumManager {
  public wings = new Map<string, MuseumWing>();
  public totalAdmissionRevenueGold: number = 0;

  constructor() {
    this.wings.set('wing_dino', {
      wingId: 'wing_dino',
      wingName: 'Hall of Primordial Dragons',
      donatedFossilCount: 0,
      targetFossilsRequired: 20,
      isUnlocked: false
    });
    this.wings.set('wing_titan', {
      wingId: 'wing_titan',
      wingName: 'Gallery of the Colossi',
      donatedFossilCount: 0,
      targetFossilsRequired: 15,
      isUnlocked: false
    });
  }

  public donateFossil(wingId: string, count: number = 1): { isUnlocked: boolean; currentCount: number } {
    const wing = this.wings.get(wingId);
    if (!wing) return { isUnlocked: false, currentCount: 0 };

    wing.donatedFossilCount += count;
    if (wing.donatedFossilCount >= wing.targetFossilsRequired) {
      wing.isUnlocked = true;
    }

    return { isUnlocked: wing.isUnlocked, currentCount: wing.donatedFossilCount };
  }

  public collectDailyAdmission(ticketPrice: number = 10, visitorCount: number = 250): number {
    const unlockedWings = Array.from(this.wings.values()).filter(w => w.isUnlocked).length;
    const revenue = ticketPrice * visitorCount * (1 + unlockedWings * 0.5);
    this.totalAdmissionRevenueGold += revenue;
    return revenue;
  }
}
