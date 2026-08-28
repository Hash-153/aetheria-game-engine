/**
 * UnderworldTrialManager.ts
 * 12-Player Raid Instances, Purgatorial Soul Wave Timers, and Tribunal Verdicts.
 */

export enum TrialPhase {
  WAVE_1_TORMENTED_SHADES = 1,
  WAVE_2_CERBERUS_PACK = 2,
  WAVE_3_JUDGES_TRIBUNAL = 3
}

export class UnderworldTrialManager {
  public trialId: string;
  public phase: TrialPhase = TrialPhase.WAVE_1_TORMENTED_SHADES;
  public soulTimerSecondsRemaining: number = 900; // 15 mins
  public shadesSlain: number = 0;
  public cerberusDefeated: boolean = false;
  public tribunalPassed: boolean = false;

  constructor(id: string) {
    this.trialId = id;
  }

  public recordShadeSlain(): void {
    if (this.phase !== TrialPhase.WAVE_1_TORMENTED_SHADES) return;
    this.shadesSlain++;
    if (this.shadesSlain >= 20) {
      this.phase = TrialPhase.WAVE_2_CERBERUS_PACK;
    }
  }

  public recordCerberusSlain(): void {
    if (this.phase !== TrialPhase.WAVE_2_CERBERUS_PACK) return;
    this.cerberusDefeated = true;
    this.phase = TrialPhase.WAVE_3_JUDGES_TRIBUNAL;
  }

  public updateTimer(deltaTimeSec: number): boolean {
    this.soulTimerSecondsRemaining = Math.max(0, this.soulTimerSecondsRemaining - deltaTimeSec);
    return this.soulTimerSecondsRemaining > 0;
  }
}
