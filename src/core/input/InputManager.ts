/**
 * InputManager.ts
 * Master input management system orchestrating Keyboard, Mouse, Gamepads, and default ActionMaps.
 */

import { Keyboard } from './Keyboard';
import { Mouse } from './Mouse';
import { GamepadDevice } from './Gamepad';
import { ActionMap } from './ActionMap';
import { Key, MouseButton, GamepadButton } from './KeyCodes';
import { Vector2 } from '../math/Vector2';

export class InputManager {
  public keyboard: Keyboard;
  public mouse: Mouse;
  public gamepad: GamepadDevice;
  public actionMap: ActionMap;

  constructor(canvas?: HTMLCanvasElement) {
    this.keyboard = new Keyboard();
    this.mouse = new Mouse(canvas);
    this.gamepad = new GamepadDevice(0);
    this.actionMap = new ActionMap();

    this.setupDefaultBindings();
  }

  private setupDefaultBindings(): void {
    // 2D Movement
    this.actionMap.bindVector2(
      'Move',
      {
        positiveKeys: [Key.KeyD, Key.ArrowRight],
        negativeKeys: [Key.KeyA, Key.ArrowLeft],
        gamepadAxis: 'leftStickX'
      },
      {
        positiveKeys: [Key.KeyS, Key.ArrowDown],
        negativeKeys: [Key.KeyW, Key.ArrowUp],
        gamepadAxis: 'leftStickY'
      }
    );

    // Actions
    this.actionMap.bindAction('Attack', {
      keys: [Key.KeyJ],
      mouseButtons: [MouseButton.Left],
      gamepadButtons: [GamepadButton.X]
    });

    this.actionMap.bindAction('CastSpell', {
      keys: [Key.KeyK],
      mouseButtons: [MouseButton.Right],
      gamepadButtons: [GamepadButton.B]
    });

    this.actionMap.bindAction('Dodge', {
      keys: [Key.Space],
      gamepadButtons: [GamepadButton.A]
    });

    this.actionMap.bindAction('Interact', {
      keys: [Key.KeyE, Key.KeyF],
      gamepadButtons: [GamepadButton.Y]
    });

    this.actionMap.bindAction('Inventory', {
      keys: [Key.KeyI],
      gamepadButtons: [GamepadButton.Select]
    });

    this.actionMap.bindAction('Character', {
      keys: [Key.KeyC]
    });

    this.actionMap.bindAction('QuestLog', {
      keys: [Key.Tab]
    });

    this.actionMap.bindAction('Console', {
      keys: [Key.Backquote]
    });
  }

  public update(): void {
    this.keyboard.update();
    this.mouse.update();
    this.gamepad.update();
  }

  public isActionDown(actionName: string): boolean {
    return this.actionMap.isActionDown(actionName, this.keyboard, this.mouse, this.gamepad);
  }

  public isActionJustPressed(actionName: string): boolean {
    return this.actionMap.isActionJustPressed(actionName, this.keyboard, this.mouse, this.gamepad);
  }

  public getMoveVector(out: Vector2 = new Vector2()): Vector2 {
    return this.actionMap.getVector2('Move', this.keyboard, this.gamepad, out);
  }
}
