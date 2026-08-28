/**
 * GLVertexArray.ts
 * WebGL 2.0 Vertex Array Object (VAO) wrapper.
 */

export class GLVertexArray {
  public gl: WebGL2RenderingContext;
  public vao: WebGLVertexArrayObject;

  constructor(gl: WebGL2RenderingContext) {
    this.gl = gl;
    const vao = gl.createVertexArray();
    if (!vao) throw new Error('Failed to create WebGL Vertex Array Object.');
    this.vao = vao;
  }

  public bind(): this {
    this.gl.bindVertexArray(this.vao);
    return this;
  }

  public unbind(): this {
    this.gl.bindVertexArray(null);
    return this;
  }

  public delete(): void {
    this.gl.deleteVertexArray(this.vao);
  }
}
