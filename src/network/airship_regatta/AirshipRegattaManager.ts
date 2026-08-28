/**
 * AirshipRegattaManager.ts
 * 8-Team Airship Regatta Races, Checkpoint Rings, and Slipstream Velocity Boosts.
 */

export interface RegattaCompetitor {
  shipId: string;
  teamName: string;
  checkpointsPassed: number;
  currentVelocityKnots: number;
  isFinished: boolean;
  finishTimeMs: number;
  finishRank: number;
}

export class AirshipRegattaManager {
  public raceId: string;
  public totalCheckpoints: number = 8;
  public isRaceActive: boolean = false;
  private competitors = new Map<string, RegattaCompetitor>();

  constructor(id: string) {
    this.raceId = id;
  }

  public registerTeam(shipId: string, name: string): void {
    this.competitors.set(shipId, {
      shipId,
      teamName: name,
      checkpointsPassed: 0,
      currentVelocityKnots: 20.0,
      isFinished: false,
      finishTimeMs: 0,
      finishRank: 0
    });
  }

  public recordCheckpoint(shipId: string, isSlipstreaming: boolean = false): { finished: boolean; rank: number } {
    const comp = this.competitors.get(shipId);
    if (!comp) return { finished: false, rank: 0 };
    if (comp.isFinished) return { finished: true, rank: comp.finishRank || 1 };

    comp.checkpointsPassed++;
    if (isSlipstreaming) {
      comp.currentVelocityKnots = Math.min(45.0, comp.currentVelocityKnots + 8.0);
    }

    if (comp.checkpointsPassed >= this.totalCheckpoints) {
      comp.isFinished = true;
      comp.finishTimeMs = Date.now();
      const finishedCount = Array.from(this.competitors.values()).filter(c => c.isFinished).length;
      comp.finishRank = finishedCount;
    }

    return { finished: comp.isFinished, rank: comp.finishRank || Array.from(this.competitors.values()).filter(c => c.isFinished).length };
  }
}
