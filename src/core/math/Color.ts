/**
 * Color.ts
 * RGBA Color class with linear/gamma conversions, hex parsing, HSL/HSV, and blending modes.
 */

export class Color {
  public r: number;
  public g: number;
  public b: number;
  public a: number;

  constructor(r: number = 1, g: number = 1, b: number = 1, a: number = 1) {
    this.r = r;
    this.g = g;
    this.b = b;
    this.a = a;
  }

  public static readonly WHITE = Object.freeze(new Color(1, 1, 1, 1));
  public static readonly BLACK = Object.freeze(new Color(0, 0, 0, 1));
  public static readonly RED = Object.freeze(new Color(1, 0, 0, 1));
  public static readonly GREEN = Object.freeze(new Color(0, 1, 0, 1));
  public static readonly BLUE = Object.freeze(new Color(0, 0, 1, 1));
  public static readonly YELLOW = Object.freeze(new Color(1, 1, 0, 1));
  public static readonly CYAN = Object.freeze(new Color(0, 1, 1, 1));
  public static readonly MAGENTA = Object.freeze(new Color(1, 0, 1, 1));
  public static readonly TRANSPARENT = Object.freeze(new Color(0, 0, 0, 0));

  public clone(): Color {
    return new Color(this.r, this.g, this.b, this.a);
  }

  public copy(c: Color): this {
    this.r = c.r;
    this.g = c.g;
    this.b = c.b;
    this.a = c.a;
    return this;
  }

  public set(r: number, g: number, b: number, a: number = 1): this {
    this.r = r;
    this.g = g;
    this.b = b;
    this.a = a;
    return this;
  }

  public setHex(hex: string): this {
    let cleanHex = hex.replace('#', '');
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split('').map(char => char + char).join('') + 'ff';
    } else if (cleanHex.length === 6) {
      cleanHex += 'ff';
    }

    const num = parseInt(cleanHex, 16);
    this.r = ((num >> 24) & 255) / 255;
    this.g = ((num >> 16) & 255) / 255;
    this.b = ((num >> 8) & 255) / 255;
    this.a = (num & 255) / 255;

    return this;
  }

  public static fromHex(hex: string): Color {
    return new Color().setHex(hex);
  }

  public setHSL(h: number, s: number, l: number, a: number = 1): this {
    h = (h % 1 + 1) % 1;
    s = Math.max(0, Math.min(1, s));
    l = Math.max(0, Math.min(1, l));

    if (s === 0) {
      this.r = this.g = this.b = l;
    } else {
      const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };

      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;

      this.r = hue2rgb(p, q, h + 1 / 3);
      this.g = hue2rgb(p, q, h);
      this.b = hue2rgb(p, q, h - 1 / 3);
    }
    this.a = a;
    return this;
  }

  public lerp(target: Color, alpha: number): this {
    this.r += (target.r - this.r) * alpha;
    this.g += (target.g - this.g) * alpha;
    this.b += (target.b - this.b) * alpha;
    this.a += (target.a - this.a) * alpha;
    return this;
  }

  public multiply(c: Color): this {
    this.r *= c.r;
    this.g *= c.g;
    this.b *= c.b;
    this.a *= c.a;
    return this;
  }

  public multiplyScalar(s: number): this {
    this.r *= s;
    this.g *= s;
    this.b *= s;
    return this;
  }

  public toCSS(): string {
    const r = Math.round(this.r * 255);
    const g = Math.round(this.g * 255);
    const b = Math.round(this.b * 255);
    return `rgba(${r}, ${g}, ${b}, ${this.a})`;
  }

  public toHex(): string {
    const r = Math.round(this.r * 255).toString(16).padStart(2, '0');
    const g = Math.round(this.g * 255).toString(16).padStart(2, '0');
    const b = Math.round(this.b * 255).toString(16).padStart(2, '0');
    return `#${r}${g}${b}`;
  }

  public toArray(): [number, number, number, number] {
    return [this.r, this.g, this.b, this.a];
  }
}
