/**
 * ForwardRenderer.ts
 * Forward 3D Rendering Pipeline with shader binding, lighting passes, and mesh drawing.
 */

import { GLContext } from '../webgl/GLContext';
import { GLProgram } from '../webgl/GLProgram';
import { GLShader } from '../webgl/GLShader';
import { Standard3DShaderSource } from '../webgl/ShaderSource';
import { Camera3D } from './Camera3D';
import { DirectionalLight } from './DirectionalLight';
import { Mesh } from './Mesh';
import { Matrix4 } from '../../core/math/Matrix4';
import { Matrix3 } from '../../core/math/Matrix3';
import { Vector3 } from '../../core/math/Vector3';
import { Color } from '../../core/math/Color';

export class ForwardRenderer {
  public glContext: GLContext;
  private standardProgram: GLProgram;
  public ambientColor: Color = new Color(0.15, 0.18, 0.22, 1);
  public mainLight: DirectionalLight = new DirectionalLight();

  private tempNormalMat = new Matrix3();

  constructor(glContext: GLContext) {
    this.glContext = glContext;
    const gl = glContext.gl;

    const vert = new GLShader(gl, gl.VERTEX_SHADER, Standard3DShaderSource.vertex);
    const frag = new GLShader(gl, gl.FRAGMENT_SHADER, Standard3DShaderSource.fragment);
    this.standardProgram = new GLProgram(gl, vert, frag);
    vert.delete();
    frag.delete();
  }

  public begin(camera: Camera3D): void {
    const gl = this.glContext.gl;
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);

    camera.updateMatrices();

    this.standardProgram.use();
    this.standardProgram.setMatrix4('u_view', camera.viewMatrix);
    this.standardProgram.setMatrix4('u_projection', camera.projectionMatrix);
    this.standardProgram.setVector3('u_cameraPos', camera.position);

    this.standardProgram.setVector3('u_lightDir', this.mainLight.direction);
    this.standardProgram.setColor('u_lightColor', this.mainLight.color);
    this.standardProgram.setColor('u_ambientColor', this.ambientColor);
  }

  public drawMesh(mesh: Mesh, modelMatrix: Matrix4): void {
    if (!mesh.vao) {
      mesh.uploadGPU(this.glContext);
    }

    const gl = this.glContext.gl;
    this.standardProgram.use();
    this.standardProgram.setMatrix4('u_model', modelMatrix);
    this.standardProgram.setColor('u_baseColor', mesh.material.baseColor);

    mesh.vao!.bind();
    gl.drawElements(gl.TRIANGLES, mesh.geometry.indices.length, gl.UNSIGNED_INT, 0);
    mesh.vao!.unbind();
  }
}
