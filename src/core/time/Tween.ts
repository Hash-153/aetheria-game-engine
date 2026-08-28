/**
 * Tween.ts
 * Flexible interpolation engine for smoothly animating numbers, vectors, and UI properties.
 */

import { Easing, EasingFunction } from './Easing';

export class Tween<T extends Record<string, number>> {
  private target: T;
  private startValues: Record<string, number> = {};
  private endValues: Partial<T> = {};
  private duration: number = 1.0;
  private elapsedTime: number = 0;
  private delay: number = 0;
  private easing: EasingFunction = Easing.easeOutQuad;
  private isRunning: boolean = false;
  private isFinished: boolean = false;

  private onUpdateCallback?: (target: T, progress: number) => void;
  private onCompleteCallback?: () => void;

  constructor(target: T) {
    this.target = target;
  }

  public to(endValues: Partial<T>, duration: number): this {
    this.endValues = endValues;
    this.duration = Math.max(0.0001, duration);
    return this;
  }

  public setDelay(delay: number): this {
    this.delay = delay;
    return this;
  }

  public setEasing(easing: EasingFunction): this {
    this.easing = easing;
    return this;
  }

  public onUpdate(callback: (target: T, progress: number) => void): this {
    this.onUpdateCallback = callback;
    return this;
  }

  public onComplete(callback: () => void): this {
    this.onCompleteCallback = callback;
    return this;
  }

  public start(): this {
    this.isRunning = true;
    this.isFinished = false;
    this.elapsedTime = -this.delay;

    // Capture starting snapshot
    for (const key in this.endValues) {
      if (typeof this.target[key] === 'number') {
        this.startValues[key] = this.target[key];
      }
    }

    return this;
  }

  public update(deltaTime: number): boolean {
    if (!this.isRunning || this.isFinished) return false;

    this.elapsedTime += deltaTime;
    if (this.elapsedTime < 0) {
      return false; // Still in delay
    }

    const t = Math.min(1, this.elapsedTime / this.duration);
    const easedT = this.easing(t);

    for (const key in this.endValues) {
      const start = this.startValues[key];
      const end = this.endValues[key]!;
      this.target[key] = (start + (end - start) * easedT) as any;
    }

    if (this.onUpdateCallback) {
      this.onUpdateCallback(this.target, t);
    }

    if (t >= 1) {
      this.isFinished = true;
      this.isRunning = false;
      if (this.onCompleteCallback) {
        this.onCompleteCallback();
      }
      return true;
    }

    return false;
  }

  public stop(): void {
    this.isRunning = false;
  }
}

export class TweenManager {
  private tweens: Tween<any>[] = [];

  public add<T extends Record<string, number>>(tween: Tween<T>): Tween<T> {
    this.tweens.push(tween);
    return tween;
  }

  public create<T extends Record<string, number>>(target: T): Tween<T> {
    const tween = new Tween<T>(target);
    this.tweens.push(tween);
    return tween;
  }

  public update(deltaTime: number): void {
    for (let i = this.tweens.length - 1; i >= 0; i--) {
      const tween = this.tweens[i];
      const finished = tween.update(deltaTime);
      if (finished) {
        this.tweens.splice(i, 1);
      }
    }
  }

  public clear(): void {
    this.tweens.length = 0;
  }
}
