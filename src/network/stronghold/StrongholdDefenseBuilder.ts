/**
 * StrongholdDefenseBuilder.ts & StrongholdRaidSimulator.ts
 * Guild Stronghold Customization, Defensive Turret Layouts, and Asynchronous Castle Siege Simulation.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface DefenseStructure {
  id: string;
  type: 'FLAME_TURRET' | 'SPIKE_PIT' | 'BARRICADE' | 'ARCHER_TOWER';
  position: Vector2;
  health: number;
  maxHealth: number;
  damage: number;
  range: number;
}

export class StrongholdDefenseBuilder {
  public guildId: string;
  public defenseBudgetPoints: number = 500;
  public defenses: DefenseStructure[] = [];

  constructor(guildId: string) {
    this.guildId = guildId;
  }

  public placeDefense(type: DefenseStructure['type'], pos: Vector2): boolean {
    const cost = type === 'FLAME_TURRET' ? 150 : type === 'ARCHER_TOWER' ? 100 : type === 'SPIKE_PIT' ? 50 : 30;
    if (this.defenseBudgetPoints < cost) return false;

    this.defenseBudgetPoints -= cost;
    this.defenses.push({
      id: 'def_' + Math.random().toString(36).substr(2, 9),
      type,
      position: pos.clone(),
      health: type === 'BARRICADE' ? 800 : 400,
      maxHealth: type === 'BARRICADE' ? 800 : 400,
      damage: type === 'FLAME_TURRET' ? 60 : type === 'ARCHER_TOWER' ? 35 : type === 'SPIKE_PIT' ? 100 : 0,
      range: type === 'FLAME_TURRET' ? 40 : type === 'ARCHER_TOWER' ? 80 : 5
    });

    return true;
  }
}

export class StrongholdRaidSimulator {
  public static simulateSiege(
    defender: StrongholdDefenseBuilder,
    attackerPower: number
  ): { victory: boolean; defenderScore: number; ratingDelta: number } {
    let totalDefenseScore = defender.defenses.reduce((acc, d) => acc + d.health + d.damage * 5, 0);

    const victory = attackerPower > totalDefenseScore;
    const ratingDelta = victory ? 32 : -24;

    return { victory, defenderScore: totalDefenseScore, ratingDelta };
  }
}
