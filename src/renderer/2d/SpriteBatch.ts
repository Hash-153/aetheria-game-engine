/**
 * SpriteBatch.ts
 * High-speed batched 2D quad renderer.
 * Groups thousands of textured or colored quads into single draw calls.
 */

import { Color } from '../../core/math/Color';
import { Vector2 } from '../../core/math/Vector2';
import { Matrix3 } from '../../core/math/Matrix3';
import { GLContext } from '../webgl/GLContext';
import { GLProgram } from '../webgl/GLProgram';
import { GLShader } from '../webgl/GLShader';
import { GLBuffer } from '../webgl/GLBuffer';
import { GLVertexArray } from '../webgl/GLVertexArray';
import { GLTexture } from '../webgl/GLTexture';
import { SpriteBatchShaderSource } from '../webgl/ShaderSource';

export class SpriteBatch {
  public glContext: GLContext;
  private maxSprites: number;
  private vertexData: Float32Array;
  private vertexBuffer: GLBuffer;
  private indexBuffer: GLBuffer;
  private vao: GLVertexArray;
  private program: GLProgram;
  private defaultWhiteTexture: GLTexture;

  private spriteCount: number = 0;
  private currentTexture: GLTexture | null = null;

  // Vertex structure: x, y, u, v, r, g, b, a (8 floats per vertex, 4 vertices per sprite = 32 floats/sprite)
  private static readonly FLOATS_PER_VERTEX = 8;
  private static readonly VERTICES_PER_SPRITE = 4;
  private static readonly FLOATS_PER_SPRITE = 32;

  constructor(glContext: GLContext, maxSprites: number = 4096) {
    this.glContext = glContext;
    this.maxSprites = maxSprites;

    const gl = glContext.gl;
    this.vertexData = new Float32Array(maxSprites * SpriteBatch.FLOATS_PER_SPRITE);

    // Compile shader program
    const vert = new GLShader(gl, gl.VERTEX_SHADER, SpriteBatchShaderSource.vertex);
    const frag = new GLShader(gl, gl.FRAGMENT_SHADER, SpriteBatchShaderSource.fragment);
    this.program = new GLProgram(gl, vert, frag);
    vert.delete();
    frag.delete();

    // Create 1x1 default white texture
    this.defaultWhiteTexture = new GLTexture(gl).uploadSolidColor(255, 255, 255, 255);

    // Setup VBO
    this.vertexBuffer = new GLBuffer(gl, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
    this.vertexBuffer.setData(this.vertexData);

    // Setup EBO (6 indices per quad)
    const indices = new Uint16Array(maxSprites * 6);
    for (let i = 0; i < maxSprites; i++) {
      const vOffset = i * 4;
      const iOffset = i * 6;
      indices[iOffset + 0] = vOffset + 0;
      indices[iOffset + 1] = vOffset + 1;
      indices[iOffset + 2] = vOffset + 2;
      indices[iOffset + 3] = vOffset + 2;
      indices[iOffset + 4] = vOffset + 3;
      indices[iOffset + 5] = vOffset + 0;
    }

    this.indexBuffer = new GLBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, gl.STATIC_DRAW);
    this.indexBuffer.setData(indices);

    // Setup VAO
    this.vao = new GLVertexArray(gl);
    this.vao.bind();
    this.vertexBuffer.bind();
    this.indexBuffer.bind();

    const stride = SpriteBatch.FLOATS_PER_VERTEX * Float32Array.BYTES_PER_ELEMENT;

    // Position (Location 0: vec2)
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, stride, 0);

    // UV (Location 1: vec2)
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, stride, 2 * Float32Array.BYTES_PER_ELEMENT);

    // Color (Location 2: vec4)
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, stride, 4 * Float32Array.BYTES_PER_ELEMENT);

    this.vao.unbind();
  }

  public begin(viewProjMatrix: Matrix3): void {
    this.spriteCount = 0;
    this.program.use();
    this.program.setMatrix3('u_projection', viewProjMatrix);
    this.currentTexture = this.defaultWhiteTexture;
  }

  public drawSprite(
    x: number, y: number, width: number, height: number,
    rotation: number = 0,
    originX: number = 0.5, originY: number = 0.5,
    u0: number = 0, v0: number = 0, u1: number = 1, v1: number = 1,
    color: Color = Color.WHITE,
    texture?: GLTexture
  ): void {
    if (this.spriteCount >= this.maxSprites) {
      this.flush();
    }

    const tex = texture || this.defaultWhiteTexture;
    if (this.currentTexture !== tex) {
      this.flush();
      this.currentTexture = tex;
    }

    const ox = width * originX;
    const oy = height * originY;

    // Local corners
    let x0 = -ox, y0 = -oy;
    let x1 = width - ox, y1 = -oy;
    let x2 = width - ox, y2 = height - oy;
    let x3 = -ox, y3 = height - oy;

    // Rotate if necessary
    if (rotation !== 0) {
      const cos = Math.cos(rotation);
      const sin = Math.sin(rotation);

      const rx0 = x0 * cos - y0 * sin; const ry0 = x0 * sin + y0 * cos;
      const rx1 = x1 * cos - y1 * sin; const ry1 = x1 * sin + y1 * cos;
      const rx2 = x2 * cos - y2 * sin; const ry2 = x2 * sin + y2 * cos;
      const rx3 = x3 * cos - y3 * sin; const ry3 = x3 * sin + y3 * cos;

      x0 = rx0; y0 = ry0;
      x1 = rx1; y1 = ry1;
      x2 = rx2; y2 = ry2;
      x3 = rx3; y3 = ry3;
    }

    // World position
    x0 += x; y0 += y;
    x1 += x; y1 += y;
    x2 += x; y2 += y;
    x3 += x; y3 += y;

    const offset = this.spriteCount * SpriteBatch.FLOATS_PER_SPRITE;
    const d = this.vertexData;

    // V0 (Top-Left)
    d[offset + 0] = x0; d[offset + 1] = y0; d[offset + 2] = u0; d[offset + 3] = v0;
    d[offset + 4] = color.r; d[offset + 5] = color.g; d[offset + 6] = color.b; d[offset + 7] = color.a;

    // V1 (Top-Right)
    d[offset + 8] = x1; d[offset + 9] = y1; d[offset + 10] = u1; d[offset + 11] = v0;
    d[offset + 12] = color.r; d[offset + 13] = color.g; d[offset + 14] = color.b; d[offset + 15] = color.a;

    // V2 (Bottom-Right)
    d[offset + 16] = x2; d[offset + 17] = y2; d[offset + 18] = u1; d[offset + 19] = v1;
    d[offset + 20] = color.r; d[offset + 21] = color.g; d[offset + 22] = color.b; d[offset + 23] = color.a;

    // V3 (Bottom-Left)
    d[offset + 24] = x3; d[offset + 25] = y3; d[offset + 26] = u0; d[offset + 27] = v1;
    d[offset + 28] = color.r; d[offset + 29] = color.g; d[offset + 30] = color.b; d[offset + 31] = color.a;

    this.spriteCount++;
  }

  public flush(): void {
    if (this.spriteCount === 0) return;

    const gl = this.glContext.gl;

    if (this.currentTexture) {
      this.currentTexture.bind(0);
      this.program.setInt('u_texture', 0);
    }

    this.vertexBuffer.bind();
    gl.bufferSubData(
      gl.ARRAY_BUFFER,
      0,
      this.vertexData.subarray(0, this.spriteCount * SpriteBatch.FLOATS_PER_SPRITE)
    );

    this.vao.bind();
    gl.drawElements(gl.TRIANGLES, this.spriteCount * 6, gl.UNSIGNED_SHORT, 0);
    this.vao.unbind();

    this.spriteCount = 0;
  }

  public end(): void {
    this.flush();
  }
}
