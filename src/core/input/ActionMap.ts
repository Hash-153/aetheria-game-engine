/**
 * ActionMap.ts
 * High-level abstract action binding system.
 * Allows binding multiple keyboard keys, mouse buttons, and gamepad inputs to game actions
 * (e.g. 'Move', 'Attack', 'Dodge', 'CastSpell').
 */

import { Keyboard } from './Keyboard';
import { Mouse } from './Mouse';
import { GamepadDevice } from './Gamepad';
import { Vector2 } from '../math/Vector2';
import { MouseButton, GamepadButton } from './KeyCodes';

export interface ActionBinding {
  keys?: string[];
  mouseButtons?: MouseButton[];
  gamepadButtons?: GamepadButton[];
}

export interface AxisBinding {
  positiveKeys?: string[];
  negativeKeys?: string[];
  gamepadAxis?: 'leftStickX' | 'leftStickY' | 'rightStickX' | 'rightStickY';
}

export class ActionMap {
  private actions = new Map<string, ActionBinding>();
  private axes2D = new Map<string, { x: AxisBinding; y: AxisBinding }>();

  public bindAction(name: string, binding: ActionBinding): this {
    this.actions.set(name, binding);
    return this;
  }

  public bindVector2(name: string, xBinding: AxisBinding, yBinding: AxisBinding): this {
    this.axes2D.set(name, { x: xBinding, y: yBinding });
    return this;
  }

  public isActionDown(name: string, keyboard: Keyboard, mouse: Mouse, gamepad: GamepadDevice): boolean {
    const b = this.actions.get(name);
    if (!b) return false;

    if (b.keys) {
      for (const k of b.keys) {
        if (keyboard.isDown(k)) return true;
      }
    }

    if (b.mouseButtons) {
      for (const mb of b.mouseButtons) {
        if (mouse.isButtonDown(mb)) return true;
      }
    }

    if (b.gamepadButtons) {
      for (const gb of b.gamepadButtons) {
        if (gamepad.isButtonDown(gb)) return true;
      }
    }

    return false;
  }

  public isActionJustPressed(name: string, keyboard: Keyboard, mouse: Mouse, gamepad: GamepadDevice): boolean {
    const b = this.actions.get(name);
    if (!b) return false;

    if (b.keys) {
      for (const k of b.keys) {
        if (keyboard.isJustPressed(k)) return true;
      }
    }

    if (b.mouseButtons) {
      for (const mb of b.mouseButtons) {
        if (mouse.isButtonJustPressed(mb)) return true;
      }
    }

    if (b.gamepadButtons) {
      for (const gb of b.gamepadButtons) {
        if (gamepad.isButtonJustPressed(gb)) return true;
      }
    }

    return false;
  }

  public getVector2(name: string, keyboard: Keyboard, gamepad: GamepadDevice, out: Vector2 = new Vector2()): Vector2 {
    const axis = this.axes2D.get(name);
    if (!axis) return out.set(0, 0);

    let x = 0;
    let y = 0;

    // Keyboard X
    if (axis.x.positiveKeys) {
      for (const k of axis.x.positiveKeys) if (keyboard.isDown(k)) x += 1;
    }
    if (axis.x.negativeKeys) {
      for (const k of axis.x.negativeKeys) if (keyboard.isDown(k)) x -= 1;
    }

    // Keyboard Y
    if (axis.y.positiveKeys) {
      for (const k of axis.y.positiveKeys) if (keyboard.isDown(k)) y += 1;
    }
    if (axis.y.negativeKeys) {
      for (const k of axis.y.negativeKeys) if (keyboard.isDown(k)) y -= 1;
    }

    // Gamepad analog override
    if (x === 0 && y === 0) {
      if (axis.x.gamepadAxis === 'leftStickX') x = gamepad.leftStick.x;
      if (axis.y.gamepadAxis === 'leftStickY') y = gamepad.leftStick.y;
    }

    out.set(x, y);
    if (out.lengthSquared() > 1) {
      out.normalize();
    }

    return out;
  }
}
