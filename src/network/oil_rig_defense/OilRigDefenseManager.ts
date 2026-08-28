/**
 * OilRigDefenseManager.ts
 * 20-Player Cooperative Bitumen Drilling Rig Defense, Pressure Blowouts, and Fuel Reserves.
 */

export class OilRigDefenseManager {
  public eventName: string = 'The Grand Tar Rig Defense';
  public isDefenseActive: boolean = false;
  public wellheadPressurePsi: number = 1200;
  public maxSafePressurePsi: number = 3000;
  public currentWave: number = 1;
  public maxWaves: number = 5;
  public isBlowoutAverted: boolean = false;

  public startDefense(): void {
    this.isDefenseActive = true;
    this.wellheadPressurePsi = 1200;
    this.currentWave = 1;
    this.isBlowoutAverted = false;
  }

  public ventPressureValve(ventAmountPsi: number = 500): number {
    this.wellheadPressurePsi = Math.max(500, this.wellheadPressurePsi - ventAmountPsi);
    return this.wellheadPressurePsi;
  }

  public advanceWave(): { wave: number; isCompleted: boolean } {
    if (!this.isDefenseActive) return { wave: 0, isCompleted: false };

    this.currentWave++;
    if (this.currentWave > this.maxWaves) {
      this.isBlowoutAverted = true;
      return { wave: this.maxWaves, isCompleted: true };
    }

    return { wave: this.currentWave, isCompleted: false };
  }
}
