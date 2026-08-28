/**
 * GLContext.ts
 * Manages WebGL 2.0 rendering context initialization, state caching, and viewport resizing.
 */

import { Color } from '../../core/math/Color';

export class GLContext {
  public canvas: HTMLCanvasElement;
  public gl: WebGL2RenderingContext;
  public width: number;
  public height: number;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: true,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false
    });

    if (!gl) {
      throw new Error('WebGL 2.0 is not supported on this browser or hardware.');
    }

    this.gl = gl;
    this.width = canvas.width;
    this.height = canvas.height;

    this.initDefaultState();
  }

  private initDefaultState(): void {
    const gl = this.gl;
    gl.viewport(0, 0, this.width, this.height);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
  }

  public resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.gl.viewport(0, 0, width, height);
  }

  public clear(color: Color = Color.BLACK, clearDepth: boolean = true): void {
    const gl = this.gl;
    gl.clearColor(color.r, color.g, color.b, color.a);
    let mask = gl.COLOR_BUFFER_BIT;
    if (clearDepth) mask |= gl.DEPTH_BUFFER_BIT;
    gl.clear(mask);
  }

  public setDepthTest(enabled: boolean): void {
    if (enabled) {
      this.gl.enable(this.gl.DEPTH_TEST);
    } else {
      this.gl.disable(this.gl.DEPTH_TEST);
    }
  }

  public setCulling(enabled: boolean): void {
    if (enabled) {
      this.gl.enable(this.gl.CULL_FACE);
    } else {
      this.gl.disable(this.gl.CULL_FACE);
    }
  }
}
