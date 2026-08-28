/**
 * Clock.ts
 * High-resolution game clock for tracking delta time, total elapsed time,
 * frame capping, and time dilation (slow-motion / pause).
 */

export class Clock {
  private startTime: number = 0;
  private lastTime: number = 0;
  private _elapsedTime: number = 0;
  private _deltaTime: number = 0;
  private _rawDeltaTime: number = 0;
  private _timeScale: number = 1.0;
  private _isPaused: boolean = false;
  private _maxDeltaTime: number = 0.1; // Clamp delta time to 100ms to prevent spiral of death

  constructor() {
    this.reset();
  }

  public start(): void {
    this.reset();
  }

  public stop(): void {
    this.pause();
  }

  public reset(): void {
    const now = this.now();
    this.startTime = now;
    this.lastTime = now;
    this._elapsedTime = 0;
    this._deltaTime = 0;
    this._rawDeltaTime = 0;
  }

  private now(): number {
    return typeof performance !== 'undefined' ? performance.now() * 0.001 : Date.now() * 0.001;
  }

  public tick(): number {
    const now = this.now();
    let delta = now - this.lastTime;
    this.lastTime = now;

    this._rawDeltaTime = delta;
    // Clamp to prevent large spikes
    delta = Math.min(delta, this._maxDeltaTime);

    if (this._isPaused) {
      this._deltaTime = 0;
    } else {
      this._deltaTime = delta * this._timeScale;
      this._elapsedTime += this._deltaTime;
    }

    return this._deltaTime;
  }

  public get deltaTime(): number {
    return this._deltaTime;
  }

  public get rawDeltaTime(): number {
    return this._rawDeltaTime;
  }

  public get elapsedTime(): number {
    return this._elapsedTime;
  }

  public get timeScale(): number {
    return this._timeScale;
  }

  public set timeScale(scale: number) {
    this._timeScale = Math.max(0, scale);
  }

  public get isPaused(): boolean {
    return this._isPaused;
  }

  public pause(): void {
    this._isPaused = true;
  }

  public resume(): void {
    this._isPaused = false;
    this.lastTime = this.now();
  }

  public togglePause(): boolean {
    if (this._isPaused) {
      this.resume();
    } else {
      this.pause();
    }
    return this._isPaused;
  }
}
