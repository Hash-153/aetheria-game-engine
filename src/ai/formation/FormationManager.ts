/**
 * FormationManager.ts
 * Tactical Squad and Army Formation Manager.
 * Computes slot offsets for Wedge, Column, Line, Circle, and Box formations oriented with leader facing vector.
 */

import { Vector2 } from '../../core/math/Vector2';

export enum FormationPattern {
  LINE,
  COLUMN,
  WEDGE,
  CIRCLE,
  BOX
}

export interface FormationSlot {
  unitId: number;
  offset: Vector2;
  worldTarget: Vector2;
}

export class FormationManager {
  public pattern: FormationPattern = FormationPattern.WEDGE;
  public spacing: number = 36;
  public slots: FormationSlot[] = [];

  public assignUnits(unitIds: number[]): void {
    this.slots = [];
    const count = unitIds.length;

    for (let i = 0; i < count; i++) {
      const offset = this.computeSlotOffset(i, count);
      this.slots.push({
        unitId: unitIds[i],
        offset,
        worldTarget: new Vector2()
      });
    }
  }

  public update(leaderPos: Vector2, leaderHeading: Vector2): void {
    const angle = Math.atan2(leaderHeading.y, leaderHeading.x);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    for (const slot of this.slots) {
      // Rotate local offset by leader orientation
      const rx = slot.offset.x * cos - slot.offset.y * sin;
      const ry = slot.offset.x * sin + slot.offset.y * cos;

      slot.worldTarget.set(leaderPos.x + rx, leaderPos.y + ry);
    }
  }

  private computeSlotOffset(index: number, total: number): Vector2 {
    const s = this.spacing;

    switch (this.pattern) {
      case FormationPattern.WEDGE: {
        if (index === 0) return new Vector2(0, 0);
        const row = Math.floor((index + 1) / 2);
        const side = index % 2 === 1 ? -1 : 1;
        return new Vector2(-row * s, side * row * s);
      }

      case FormationPattern.LINE: {
        const side = index % 2 === 1 ? -1 : 1;
        const dist = Math.ceil(index / 2);
        return new Vector2(0, side * dist * s);
      }

      case FormationPattern.COLUMN: {
        return new Vector2(-index * s, 0);
      }

      case FormationPattern.CIRCLE: {
        const angle = (index / total) * Math.PI * 2;
        const radius = s * (total / (2 * Math.PI));
        return new Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius);
      }

      case FormationPattern.BOX: {
        const sideLen = Math.ceil(Math.sqrt(total));
        const row = Math.floor(index / sideLen);
        const col = index % sideLen;
        return new Vector2(-row * s, (col - sideLen / 2) * s);
      }
    }
  }
}
