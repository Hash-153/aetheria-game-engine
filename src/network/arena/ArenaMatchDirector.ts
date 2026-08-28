/**
 * ArenaMatchDirector.ts & ArenaMapLayouts.ts
 * Competitive 3v3 Gladiatorial Arena Director, Overtime Dampening, and Pillar LOS Kiting.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface ArenaCombatant {
  playerId: string;
  team: 'GOLD' | 'CRIMSON';
  health: number;
  maxHealth: number;
  isAlive: boolean;
  position: Vector2;
}

export class ArenaMatchDirector {
  public matchDurationSec: number = 0;
  public dampeningPct: number = 0.0; // Dampens healing: +1% every 10s after 2 minutes
  public combatants: ArenaCombatant[] = [];
  public isMatchOver: boolean = false;
  public winningTeam: 'GOLD' | 'CRIMSON' | 'DRAW' | null = null;

  public addCombatant(combatant: ArenaCombatant): void {
    this.combatants.push(combatant);
  }

  public update(deltaTime: number): void {
    if (this.isMatchOver) return;

    this.matchDurationSec += deltaTime;

    // Dampening starts after 120s (2 mins)
    if (this.matchDurationSec > 120.0) {
      const overtime = this.matchDurationSec - 120.0;
      this.dampeningPct = Math.min(0.9, (overtime / 10.0) * 0.01); // Up to 90% healing reduction
    }

    const goldAlive = this.combatants.some(c => c.team === 'GOLD' && c.isAlive);
    const crimsonAlive = this.combatants.some(c => c.team === 'CRIMSON' && c.isAlive);

    if (!goldAlive && !crimsonAlive) {
      this.isMatchOver = true;
      this.winningTeam = 'DRAW';
    } else if (!goldAlive) {
      this.isMatchOver = true;
      this.winningTeam = 'CRIMSON';
    } else if (!crimsonAlive) {
      this.isMatchOver = true;
      this.winningTeam = 'GOLD';
    }
  }
}

export interface ArenaPillar {
  position: Vector2;
  radius: number;
}

export class ArenaMapLayouts {
  public static getNagrandRingLayout(): ArenaPillar[] {
    return [
      { position: new Vector2(-25, -25), radius: 6.0 },
      { position: new Vector2(25, -25), radius: 6.0 },
      { position: new Vector2(-25, 25), radius: 6.0 },
      { position: new Vector2(25, 25), radius: 6.0 }
    ];
  }
}
