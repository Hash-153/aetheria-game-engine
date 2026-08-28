/**
 * GLProgram.ts
 * WebGL 2.0 Shader Program manager with uniform location caching and binding.
 */

import { GLShader } from './GLShader';
import { Matrix3 } from '../../core/math/Matrix3';
import { Matrix4 } from '../../core/math/Matrix4';
import { Vector2 } from '../../core/math/Vector2';
import { Vector3 } from '../../core/math/Vector3';
import { Vector4 } from '../../core/math/Vector4';
import { Color } from '../../core/math/Color';

export class GLProgram {
  public gl: WebGL2RenderingContext;
  public program: WebGLProgram;
  private uniformLocations = new Map<string, WebGLUniformLocation>();
  private attributeLocations = new Map<string, number>();

  constructor(gl: WebGL2RenderingContext, vertShader: GLShader, fragShader: GLShader) {
    this.gl = gl;
    const prog = gl.createProgram();
    if (!prog) {
      throw new Error('Failed to create WebGL Program.');
    }
    this.program = prog;

    gl.attachShader(this.program, vertShader.shader);
    gl.attachShader(this.program, fragShader.shader);
    gl.linkProgram(this.program);

    if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
      const info = gl.getProgramInfoLog(this.program);
      gl.deleteProgram(this.program);
      throw new Error(`Shader program link error: ${info}`);
    }
  }

  public use(): this {
    this.gl.useProgram(this.program);
    return this;
  }

  public getUniformLocation(name: string): WebGLUniformLocation | null {
    let loc = this.uniformLocations.get(name);
    if (loc === undefined) {
      const glLoc = this.gl.getUniformLocation(this.program, name);
      if (glLoc) {
        this.uniformLocations.set(name, glLoc);
        return glLoc;
      }
      return null;
    }
    return loc;
  }

  public setFloat(name: string, value: number): void {
    const loc = this.getUniformLocation(name);
    if (loc) this.gl.uniform1f(loc, value);
  }

  public setInt(name: string, value: number): void {
    const loc = this.getUniformLocation(name);
    if (loc) this.gl.uniform1i(loc, value);
  }

  public setVector2(name: string, v: Vector2): void {
    const loc = this.getUniformLocation(name);
    if (loc) this.gl.uniform2f(loc, v.x, v.y);
  }

  public setVector3(name: string, v: Vector3): void {
    const loc = this.getUniformLocation(name);
    if (loc) this.gl.uniform3f(loc, v.x, v.y, v.z);
  }

  public setVector4(name: string, v: Vector4): void {
    const loc = this.getUniformLocation(name);
    if (loc) this.gl.uniform4f(loc, v.x, v.y, v.z, v.w);
  }

  public setColor(name: string, c: Color): void {
    const loc = this.getUniformLocation(name);
    if (loc) this.gl.uniform4f(loc, c.r, c.g, c.b, c.a);
  }

  public setMatrix3(name: string, m: Matrix3): void {
    const loc = this.getUniformLocation(name);
    if (loc) this.gl.uniformMatrix3fv(loc, false, m.elements);
  }

  public setMatrix4(name: string, m: Matrix4): void {
    const loc = this.getUniformLocation(name);
    if (loc) this.gl.uniformMatrix4fv(loc, false, m.elements);
  }

  public delete(): void {
    this.gl.deleteProgram(this.program);
  }
}
