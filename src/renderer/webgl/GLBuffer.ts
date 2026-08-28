/**
 * GLBuffer.ts
 * WebGL 2.0 Vertex Buffer (VBO) and Index Buffer (EBO) wrapper.
 */

export class GLBuffer {
  public gl: WebGL2RenderingContext;
  public buffer: WebGLBuffer;
  public target: number;
  public usage: number;

  constructor(
    gl: WebGL2RenderingContext,
    target: number = gl.ARRAY_BUFFER,
    usage: number = gl.STATIC_DRAW
  ) {
    this.gl = gl;
    this.target = target;
    this.usage = usage;
    const buf = gl.createBuffer();
    if (!buf) {
      throw new Error('Failed to create WebGL buffer.');
    }
    this.buffer = buf;
  }

  public bind(): this {
    this.gl.bindBuffer(this.target, this.buffer);
    return this;
  }

  public unbind(): this {
    this.gl.bindBuffer(this.target, null);
    return this;
  }

  public setData(data: ArrayBufferView): this {
    this.bind();
    this.gl.bufferData(this.target, data, this.usage);
    return this;
  }

  public setSubData(offset: number, data: ArrayBufferView): this {
    this.bind();
    this.gl.bufferSubData(this.target, offset, data);
    return this;
  }

  public delete(): void {
    this.gl.deleteBuffer(this.buffer);
  }
}
