/**
 * KeyCodes.ts
 * Standard Keyboard, Mouse, and Gamepad input constants.
 */

export enum Key {
  // Arrow Keys
  ArrowUp = 'ArrowUp',
  ArrowDown = 'ArrowDown',
  ArrowLeft = 'ArrowLeft',
  ArrowRight = 'ArrowRight',

  // Letters
  KeyW = 'KeyW',
  KeyA = 'KeyA',
  KeyS = 'KeyS',
  KeyD = 'KeyD',
  KeyE = 'KeyE',
  KeyQ = 'KeyQ',
  KeyR = 'KeyR',
  KeyF = 'KeyF',
  KeyI = 'KeyI',
  KeyC = 'KeyC',
  KeyM = 'KeyM',
  KeyJ = 'KeyJ',
  KeyK = 'KeyK',
  KeyL = 'KeyL',

  // Numbers
  Digit1 = 'Digit1',
  Digit2 = 'Digit2',
  Digit3 = 'Digit3',
  Digit4 = 'Digit4',
  Digit5 = 'Digit5',

  // Function Keys & Modifiers
  Space = 'Space',
  ShiftLeft = 'ShiftLeft',
  ShiftRight = 'ShiftRight',
  ControlLeft = 'ControlLeft',
  AltLeft = 'AltLeft',
  Escape = 'Escape',
  Enter = 'Enter',
  Tab = 'Tab',
  Backquote = 'Backquote' // Tilde `
}

export enum MouseButton {
  Left = 0,
  Middle = 1,
  Right = 2
}

export enum GamepadButton {
  A = 0,
  B = 1,
  X = 2,
  Y = 3,
  LB = 4,
  RB = 5,
  LT = 6,
  RT = 7,
  Select = 8,
  Start = 9,
  LStick = 10,
  RStick = 11,
  DpadUp = 12,
  DpadDown = 13,
  DpadLeft = 14,
  DpadRight = 15
}
