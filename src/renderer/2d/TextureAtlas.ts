/**
 * TextureAtlas.ts
 * Manages sprite sheets, UV coordinates, frames, and animation sequences.
 */

export interface AtlasFrame {
  x: number;
  y: number;
  width: number;
  height: number;
  u0: number;
  v0: number;
  u1: number;
  v1: number;
}

export class TextureAtlas {
  public textureWidth: number;
  public textureHeight: number;
  private frames = new Map<string, AtlasFrame>();
  private animations = new Map<string, string[]>();

  constructor(textureWidth: number = 512, textureHeight: number = 512) {
    this.textureWidth = textureWidth;
    this.textureHeight = textureHeight;
  }

  public addFrame(name: string, x: number, y: number, width: number, height: number): void {
    const u0 = x / this.textureWidth;
    const v0 = y / this.textureHeight;
    const u1 = (x + width) / this.textureWidth;
    const v1 = (y + height) / this.textureHeight;

    this.frames.set(name, {
      x,
      y,
      width,
      height,
      u0,
      v0,
      u1,
      v1
    });
  }

  public getFrame(name: string): AtlasFrame | undefined {
    return this.frames.get(name);
  }

  public addAnimation(name: string, frameNames: string[]): void {
    this.animations.set(name, frameNames);
  }

  public getAnimation(name: string): string[] | undefined {
    return this.animations.get(name);
  }
}
