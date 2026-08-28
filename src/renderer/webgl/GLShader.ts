/**
 * GLShader.ts
 * WebGL 2.0 Shader wrapper for compiling Vertex and Fragment shaders.
 */

export class GLShader {
  public gl: WebGL2RenderingContext;
  public shader: WebGLShader;
  public type: number;

  constructor(gl: WebGL2RenderingContext, type: number, source: string) {
    this.gl = gl;
    this.type = type;
    const shader = gl.createShader(type);
    if (!shader) {
      throw new Error('Failed to create WebGL shader object.');
    }
    this.shader = shader;

    gl.shaderSource(this.shader, source);
    gl.compileShader(this.shader);

    if (!gl.getShaderParameter(this.shader, gl.COMPILE_STATUS)) {
      const info = gl.getShaderInfoLog(this.shader);
      gl.deleteShader(this.shader);
      throw new Error(`Shader compilation error: ${info}`);
    }
  }

  public delete(): void {
    this.gl.deleteShader(this.shader);
  }
}
