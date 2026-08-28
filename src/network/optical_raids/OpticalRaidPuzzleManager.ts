/**
 * OpticalRaidPuzzleManager.ts
 * 10-Player Cooperative Optical Laser Refraction Puzzle Raids and Radiant Vault Unlocks.
 */

export interface OpticalMirrorPedestal {
  pedestalId: string;
  currentAngleDegrees: number;
  targetAngleDegrees: number;
  isBeamAligned: boolean;
}

export class OpticalRaidPuzzleManager {
  public raidId: string;
  public mirrors = new Map<string, OpticalMirrorPedestal>();
  public isVaultDoorUnlocked: boolean = false;

  constructor(id: string) {
    this.raidId = id;
    this.mirrors.set('mirror_north', {
      pedestalId: 'mirror_north',
      currentAngleDegrees: 0,
      targetAngleDegrees: 45,
      isBeamAligned: false
    });
    this.mirrors.set('mirror_south', {
      pedestalId: 'mirror_south',
      currentAngleDegrees: 0,
      targetAngleDegrees: 135,
      isBeamAligned: false
    });
  }

  public rotateMirror(pedestalId: string, deltaDegrees: number): boolean {
    const mirror = this.mirrors.get(pedestalId);
    if (!mirror || this.isVaultDoorUnlocked) return false;

    mirror.currentAngleDegrees = (mirror.currentAngleDegrees + deltaDegrees) % 360;
    mirror.isBeamAligned = Math.abs(mirror.currentAngleDegrees - mirror.targetAngleDegrees) < 5;

    const allAligned = Array.from(this.mirrors.values()).every(m => m.isBeamAligned);
    if (allAligned) {
      this.isVaultDoorUnlocked = true;
    }

    return mirror.isBeamAligned;
  }
}
