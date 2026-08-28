/**
 * GBuffer.ts
 * Geometry Buffer (G-Buffer) for Deferred 3D Shading Pipeline.
 * Manages Multiple Render Targets (MRT) for Albedo, World Normal, Position/Depth, and PBR Material Properties.
 */

import { GLFramebuffer } from '../webgl/GLFramebuffer';
import { GLTexture } from '../webgl/GLTexture';

export class GBuffer {
  public gl: WebGL2RenderingContext;
  public width: number;
  public height: number;
  public framebuffer: GLFramebuffer;

  public albedoTexture: GLTexture;
  public normalTexture: GLTexture;
  public positionTexture: GLTexture;
  public pbrTexture: GLTexture; // R = Roughness, G = Metallic, B = Cavity, A = Ambient Occlusion

  constructor(gl: WebGL2RenderingContext, width: number, height: number) {
    this.gl = gl;
    this.width = width;
    this.height = height;

    this.framebuffer = new GLFramebuffer(gl);
    this.framebuffer.bind();

    // 1. Albedo + Specular (RGBA8) -> Color Attachment 0
    this.albedoTexture = new GLTexture(gl, width, height, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.albedoTexture.texture, 0);

    // 2. Normal + Curvature (RGBA16F) -> Color Attachment 1
    this.normalTexture = new GLTexture(gl, width, height, gl.RGBA16F, gl.RGBA, gl.FLOAT);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, this.normalTexture.texture, 0);

    // 3. Position + Linear Depth (RGBA16F) -> Color Attachment 2
    this.positionTexture = new GLTexture(gl, width, height, gl.RGBA16F, gl.RGBA, gl.FLOAT);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT2, gl.TEXTURE_2D, this.positionTexture.texture, 0);

    // 4. PBR Roughness/Metallic (RGBA8) -> Color Attachment 3
    this.pbrTexture = new GLTexture(gl, width, height, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT3, gl.TEXTURE_2D, this.pbrTexture.texture, 0);

    // Specify MRT draw buffers
    gl.drawBuffers([
      gl.COLOR_ATTACHMENT0,
      gl.COLOR_ATTACHMENT1,
      gl.COLOR_ATTACHMENT2,
      gl.COLOR_ATTACHMENT3
    ]);

    this.framebuffer.unbind();
  }

  public bindForWriting(): void {
    this.framebuffer.bind();
    this.gl.viewport(0, 0, this.width, this.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
  }

  public unbind(): void {
    this.framebuffer.unbind();
  }
}
