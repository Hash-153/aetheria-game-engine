/**
 * SquadLeader.ts & SquadFormation.ts
 * AI Tactical Squad Coordination and Dynamic Formations.
 */

import { Vector2 } from '../../core/math/Vector2';

export enum SquadOrder {
  FOLLOW_LEADER,
  SUPPRESS_FIRE,
  FLANK_LEFT,
  FLANK_RIGHT,
  PINCER_ATTACK,
  RETREAT
}

export enum FormationType {
  WEDGE,
  LINE,
  COLUMN,
  ECHELON_RIGHT,
  DEFENSIVE_CIRCLE
}

export interface SquadMember {
  id: number;
  position: Vector2;
  role: 'LEADER' | 'ASSAULT' | 'SNIPER' | 'MEDIC' | 'HEAVY';
}

export class SquadLeader {
  public members: SquadMember[] = [];
  public currentOrder: SquadOrder = SquadOrder.FOLLOW_LEADER;
  public formation: FormationType = FormationType.WEDGE;

  public addMember(member: SquadMember): void {
    this.members.push(member);
  }

  public issueOrder(order: SquadOrder): void {
    this.currentOrder = order;
  }

  /** Computes desired target positions for all squad members based on leader position and facing */
  public computeFormationSlots(leaderPos: Vector2, leaderFacing: Vector2): Map<number, Vector2> {
    const slots = new Map<number, Vector2>();
    const forward = leaderFacing.clone().normalize();
    const right = new Vector2(-forward.y, forward.x);
    const spacing = 40.0;

    for (let i = 0; i < this.members.length; i++) {
      const member = this.members[i];
      if (member.role === 'LEADER') {
        slots.set(member.id, leaderPos.clone());
        continue;
      }

      let offset = new Vector2();
      const indexInFormation = i; // 1, 2, 3...

      switch (this.formation) {
        case FormationType.WEDGE: {
          const side = indexInFormation % 2 === 1 ? 1 : -1;
          const row = Math.ceil(indexInFormation / 2);
          offset = right.clone().scale(side * row * spacing).addScaledVector(forward, -row * spacing);
          break;
        }

        case FormationType.LINE: {
          const side = indexInFormation % 2 === 1 ? 1 : -1;
          const dist = Math.ceil(indexInFormation / 2);
          offset = right.clone().scale(side * dist * spacing);
          break;
        }

        case FormationType.COLUMN: {
          offset = forward.clone().scale(-indexInFormation * spacing);
          break;
        }
      }

      slots.set(member.id, leaderPos.clone().add(offset));
    }

    return slots;
  }
}
