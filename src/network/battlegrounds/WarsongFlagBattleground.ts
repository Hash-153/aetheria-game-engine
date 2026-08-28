/**
 * WarsongFlagBattleground.ts & ArathiBasinBases.ts
 * Competitive Multiplayer 10v10 Capture The Flag and 5-Node Resource Domination Battlegrounds.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface CTFFlagState {
  team: 'ALLIANCE' | 'HORDE';
  status: 'AT_BASE' | 'CARRIED' | 'DROPPED';
  carrierId?: string;
  carrierSpeedPenaltyPct: number;
  droppedPos?: Vector2;
  returnTimerSec: number;
}

export class WarsongFlagBattleground {
  public allianceCaptures: number = 0;
  public hordeCaptures: number = 0;
  public maxCapturesToWin: number = 3;
  public isGameOver: boolean = false;
  public winner: 'ALLIANCE' | 'HORDE' | null = null;

  public allianceFlag: CTFFlagState = {
    team: 'ALLIANCE',
    status: 'AT_BASE',
    carrierSpeedPenaltyPct: 0.15,
    returnTimerSec: 0
  };

  public hordeFlag: CTFFlagState = {
    team: 'HORDE',
    status: 'AT_BASE',
    carrierSpeedPenaltyPct: 0.15,
    returnTimerSec: 0
  };

  public captureFlag(capturingTeam: 'ALLIANCE' | 'HORDE'): boolean {
    if (this.isGameOver) return false;

    if (capturingTeam === 'ALLIANCE') {
      this.allianceCaptures++;
      this.hordeFlag.status = 'AT_BASE';
      this.hordeFlag.carrierId = undefined;
      if (this.allianceCaptures >= this.maxCapturesToWin) {
        this.isGameOver = true;
        this.winner = 'ALLIANCE';
      }
      return true;
    } else {
      this.hordeCaptures++;
      this.allianceFlag.status = 'AT_BASE';
      this.allianceFlag.carrierId = undefined;
      if (this.hordeCaptures >= this.maxCapturesToWin) {
        this.isGameOver = true;
        this.winner = 'HORDE';
      }
      return true;
    }
  }
}

export interface DominationNode {
  id: string;
  name: string;
  owner: 'ALLIANCE' | 'HORDE' | 'NEUTRAL';
}

export class ArathiBasinBases {
  public allianceResources: number = 0;
  public hordeResources: number = 0;
  public targetResources: number = 2000;
  public isGameOver: boolean = false;
  public winner: 'ALLIANCE' | 'HORDE' | null = null;

  public nodes: DominationNode[] = [
    { id: 'node_stables', name: 'Stables', owner: 'NEUTRAL' },
    { id: 'node_blacksmith', name: 'Blacksmith', owner: 'NEUTRAL' },
    { id: 'node_lumbermill', name: 'Lumber Mill', owner: 'NEUTRAL' },
    { id: 'node_goldmine', name: 'Gold Mine', owner: 'NEUTRAL' },
    { id: 'node_farm', name: 'Farm', owner: 'NEUTRAL' }
  ];

  public tickResources(deltaTimeSec: number): void {
    if (this.isGameOver) return;

    const allianceBases = this.nodes.filter(n => n.owner === 'ALLIANCE').length;
    const hordeBases = this.nodes.filter(n => n.owner === 'HORDE').length;

    // Tick rate scales exponentially with base count (1 base = 10/s, 5 bases = 100/s)
    const baseRates = [0, 10, 20, 40, 70, 100];
    this.allianceResources += baseRates[allianceBases] * deltaTimeSec;
    this.hordeResources += baseRates[hordeBases] * deltaTimeSec;

    if (this.allianceResources >= this.targetResources) {
      this.isGameOver = true;
      this.winner = 'ALLIANCE';
    } else if (this.hordeResources >= this.targetResources) {
      this.isGameOver = true;
      this.winner = 'HORDE';
    }
  }
}
