/**
 * GLTexture.ts
 * WebGL 2.0 2D Texture object wrapper with filtering, wrapping, and mipmap generation.
 */

export class GLTexture {
  public gl: WebGL2RenderingContext;
  public texture: WebGLTexture;
  public width: number = 0;
  public height: number = 0;

  constructor(gl: WebGL2RenderingContext) {
    this.gl = gl;
    const tex = gl.createTexture();
    if (!tex) {
      throw new Error('Failed to create WebGL Texture.');
    }
    this.texture = tex;
  }

  public bind(unit: number = 0): this {
    this.gl.activeTexture(this.gl.TEXTURE0 + unit);
    this.gl.bindTexture(this.gl.TEXTURE_2D, this.texture);
    return this;
  }

  public unbind(unit: number = 0): this {
    this.gl.activeTexture(this.gl.TEXTURE0 + unit);
    this.gl.bindTexture(this.gl.TEXTURE_2D, null);
    return this;
  }

  public setFilter(minFilter: number, magFilter: number): this {
    this.bind();
    this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, minFilter);
    this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, magFilter);
    return this;
  }

  public setWrap(wrapS: number, wrapT: number): this {
    this.bind();
    this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, wrapS);
    this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, wrapT);
    return this;
  }

  public uploadSolidColor(r: number, g: number, b: number, a: number = 255): this {
    this.bind();
    const pixel = new Uint8Array([r, g, b, a]);
    this.gl.texImage2D(
      this.gl.TEXTURE_2D, 0, this.gl.RGBA,
      1, 1, 0,
      this.gl.RGBA, this.gl.UNSIGNED_BYTE, pixel
    );
    this.width = 1;
    this.height = 1;
    this.setFilter(this.gl.NEAREST, this.gl.NEAREST);
    return this;
  }

  public uploadImage(image: HTMLImageElement | HTMLCanvasElement): this {
    this.bind();
    this.gl.texImage2D(
      this.gl.TEXTURE_2D, 0, this.gl.RGBA,
      this.gl.RGBA, this.gl.UNSIGNED_BYTE, image
    );
    this.width = image.width;
    this.height = image.height;
    this.setFilter(this.gl.NEAREST, this.gl.NEAREST);
    return this;
  }

  public delete(): void {
    this.gl.deleteTexture(this.texture);
  }
}
