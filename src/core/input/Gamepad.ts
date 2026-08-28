/**
 * Gamepad.ts
 * HTML5 Gamepad API polling, analog stick deadzones, and vibration feedback.
 */

import { Vector2 } from '../math/Vector2';
import { GamepadButton } from './KeyCodes';

export class GamepadDevice {
  public index: number;
  public leftStick: Vector2 = new Vector2();
  public rightStick: Vector2 = new Vector2();
  public deadzone: number = 0.15;

  private currentButtons: boolean[] = new Array(16).fill(false);
  private previousButtons: boolean[] = new Array(16).fill(false);

  constructor(index: number = 0) {
    this.index = index;
  }

  public update(): void {
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return;

    const gamepads = navigator.getGamepads();
    const gp = gamepads[this.index];
    if (!gp) return;

    // Read buttons
    for (let i = 0; i < 16; i++) {
      this.previousButtons[i] = this.currentButtons[i];
      this.currentButtons[i] = gp.buttons[i] ? gp.buttons[i].pressed : false;
    }

    // Read Left Stick
    const lx = gp.axes[0] || 0;
    const ly = gp.axes[1] || 0;
    this.leftStick.set(Math.abs(lx) > this.deadzone ? lx : 0, Math.abs(ly) > this.deadzone ? ly : 0);

    // Read Right Stick
    const rx = gp.axes[2] || 0;
    const ry = gp.axes[3] || 0;
    this.rightStick.set(Math.abs(rx) > this.deadzone ? rx : 0, Math.abs(ry) > this.deadzone ? ry : 0);
  }

  public isButtonDown(btn: GamepadButton): boolean {
    return this.currentButtons[btn] || false;
  }

  public isButtonJustPressed(btn: GamepadButton): boolean {
    return this.currentButtons[btn] && !this.previousButtons[btn];
  }

  public isButtonJustReleased(btn: GamepadButton): boolean {
    return !this.currentButtons[btn] && this.previousButtons[btn];
  }

  public vibrate(durationMs: number = 200, strongMagnitude: number = 0.5, weakMagnitude: number = 0.5): void {
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return;
    const gp = navigator.getGamepads()[this.index];
    if (gp && (gp as any).vibrationActuator) {
      (gp as any).vibrationActuator.playEffect('dual-rumble', {
        startDelay: 0,
        duration: durationMs,
        weakMagnitude: weakMagnitude,
        strongMagnitude: strongMagnitude
      });
    }
  }
}
