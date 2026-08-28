/**
 * SupernovaRaidManager.ts
 * 30-Player Collapsing Star Titan Raids, Singularity Dodging, and Magnetic Shield Synchronization.
 */

export interface MagneticPylonStation {
  pylonId: string;
  isEnergized: boolean;
  magneticFieldTesla: number;
}

export class SupernovaRaidManager {
  public raidId: string;
  public titanHealth: number = 40000;
  public pylons: MagneticPylonStation[] = [
    { pylonId: 'pylon_north', isEnergized: false, magneticFieldTesla: 15 },
    { pylonId: 'pylon_south', isEnergized: false, magneticFieldTesla: 15 },
    { pylonId: 'pylon_east', isEnergized: false, magneticFieldTesla: 15 },
    { pylonId: 'pylon_west', isEnergized: false, magneticFieldTesla: 15 }
  ];
  public isMagneticConfinementActive: boolean = false;
  public isTitanCollapsed: boolean = false;

  constructor(id: string) {
    this.raidId = id;
  }

  public energizePylon(pylonId: string): boolean {
    const pylon = this.pylons.find(p => p.pylonId === pylonId);
    if (!pylon) return false;

    pylon.isEnergized = true;
    this.isMagneticConfinementActive = this.pylons.every(p => p.isEnergized);

    if (this.isMagneticConfinementActive) {
      this.titanHealth = Math.max(0, this.titanHealth - 10000);
      if (this.titanHealth === 0) {
        this.isTitanCollapsed = true;
      }
    }

    return this.isMagneticConfinementActive;
  }
}
