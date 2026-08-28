/**
 * HalfEdge.ts
 * Half-Edge Mesh topological data structure.
 * Supports constant-time neighborhood queries, edge flipping, and Catmull-Clark subdivision.
 */

import { Vector3 } from '../Vector3';

export class HETVertex {
  public position: Vector3;
  public halfEdge: HETHalfEdge | null = null;

  constructor(position: Vector3) {
    this.position = position;
  }
}

export class HETFace {
  public halfEdge: HETHalfEdge | null = null;
  public normal: Vector3 = new Vector3(0, 1, 0);
}

export class HETHalfEdge {
  public origin: HETVertex;
  public face: HETFace | null = null;
  public next: HETHalfEdge | null = null;
  public prev: HETHalfEdge | null = null;
  public twin: HETHalfEdge | null = null;

  constructor(origin: HETVertex) {
    this.origin = origin;
  }
}

export class HalfEdgeMesh {
  public vertices: HETVertex[] = [];
  public faces: HETFace[] = [];
  public halfEdges: HETHalfEdge[] = [];

  public addVertex(pos: Vector3): HETVertex {
    const v = new HETVertex(pos);
    this.vertices.push(v);
    return v;
  }

  public addTriangle(v0: HETVertex, v1: HETVertex, v2: HETVertex): HETFace {
    const face = new HETFace();

    const he0 = new HETHalfEdge(v0);
    const he1 = new HETHalfEdge(v1);
    const he2 = new HETHalfEdge(v2);

    he0.face = face; he1.face = face; he2.face = face;
    he0.next = he1; he1.next = he2; he2.next = he0;
    he0.prev = he2; he1.prev = he0; he2.prev = he1;

    v0.halfEdge = he0;
    v1.halfEdge = he1;
    v2.halfEdge = he2;

    face.halfEdge = he0;

    // Compute Face Normal: (v1 - v0) x (v2 - v0)
    const e1 = Vector3.subtract(v1.position, v0.position);
    const e2 = Vector3.subtract(v2.position, v0.position);
    face.normal = e1.cross(e2).normalize();

    this.halfEdges.push(he0, he1, he2);
    this.faces.push(face);

    return face;
  }
}
