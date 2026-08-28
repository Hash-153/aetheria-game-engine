/**
 * GLFramebuffer.ts
 * WebGL 2.0 Offscreen Framebuffer object for post-processing render targets, bloom, and shadow maps.
 */

import { GLTexture } from './GLTexture';

export class GLFramebuffer {
  public gl: WebGL2RenderingContext;
  public framebuffer: WebGLFramebuffer;
  public texture: GLTexture;
  public width: number;
  public height: number;

  constructor(gl: WebGL2RenderingContext, width: number, height: number) {
    this.gl = gl;
    this.width = width;
    this.height = height;

    const fb = gl.createFramebuffer();
    if (!fb) throw new Error('Failed to create WebGL Framebuffer.');
    this.framebuffer = fb;

    this.texture = new GLTexture(gl);
    this.texture.bind();
    gl.texImage2D(
      gl.TEXTURE_2D, 0, gl.RGBA,
      width, height, 0,
      gl.RGBA, gl.UNSIGNED_BYTE, null
    );
    this.texture.setFilter(gl.LINEAR, gl.LINEAR);
    this.texture.setWrap(gl.CLAMP_TO_EDGE, gl.CLAMP_TO_EDGE);

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.texture.texture, 0);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  public bind(): void {
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebuffer);
    this.gl.viewport(0, 0, this.width, this.height);
  }

  public unbind(originalWidth: number, originalHeight: number): void {
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    this.gl.viewport(0, 0, originalWidth, originalHeight);
  }

  public delete(): void {
    this.gl.deleteFramebuffer(this.framebuffer);
    this.texture.delete();
  }
}
