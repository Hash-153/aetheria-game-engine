/**
 * Material.ts
 * Surface shader material properties (Albedo, Roughness, Metallic, Emission).
 */

import { Color } from '../../core/math/Color';
import { GLTexture } from '../webgl/GLTexture';

export class Material {
  public baseColor: Color = new Color(1, 1, 1, 1);
  public roughness: number = 0.5;
  public metallic: number = 0.0;
  public emissiveColor: Color = new Color(0, 0, 0, 1);
  public albedoTexture: GLTexture | null = null;
  public normalTexture: GLTexture | null = null;
  public doubleSided: boolean = false;
  public wireframe: boolean = false;

  constructor(baseColor: Color = Color.WHITE) {
    this.baseColor.copy(baseColor);
  }
}
