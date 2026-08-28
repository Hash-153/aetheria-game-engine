/**
 * Mesh.ts
 * 3D Renderable Mesh component combining Geometry, Material, and WebGL GPU buffers.
 */

import { Component } from '../../core/ecs/Component';
import { Geometry } from './Geometry';
import { Material } from './Material';
import { GLBuffer } from '../webgl/GLBuffer';
import { GLVertexArray } from '../webgl/GLVertexArray';
import { GLContext } from '../webgl/GLContext';

export class Mesh implements Component {
  public geometry: Geometry;
  public material: Material;

  public vboPositions?: GLBuffer;
  public vboNormals?: GLBuffer;
  public vboUVs?: GLBuffer;
  public ebo?: GLBuffer;
  public vao?: GLVertexArray;

  constructor(geometry: Geometry, material: Material = new Material()) {
    this.geometry = geometry;
    this.material = material;
  }

  public uploadGPU(glContext: GLContext): void {
    const gl = glContext.gl;

    this.vboPositions = new GLBuffer(gl, gl.ARRAY_BUFFER, gl.STATIC_DRAW);
    this.vboPositions.setData(this.geometry.positions);

    this.vboNormals = new GLBuffer(gl, gl.ARRAY_BUFFER, gl.STATIC_DRAW);
    this.vboNormals.setData(this.geometry.normals);

    this.vboUVs = new GLBuffer(gl, gl.ARRAY_BUFFER, gl.STATIC_DRAW);
    this.vboUVs.setData(this.geometry.uvs);

    this.ebo = new GLBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, gl.STATIC_DRAW);
    this.ebo.setData(this.geometry.indices);

    this.vao = new GLVertexArray(gl);
    this.vao.bind();

    // Position: Location 0
    this.vboPositions.bind();
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

    // Normal: Location 1
    this.vboNormals.bind();
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

    // UV: Location 2
    this.vboUVs.bind();
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0);

    this.ebo.bind();
    this.vao.unbind();
  }
}
