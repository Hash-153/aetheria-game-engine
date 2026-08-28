/**
 * NetworkTransformReplication.ts & RPCDispatcher.ts
 * Quantized Network Transform Replication and Type-Safe Remote Procedure Call (RPC) Dispatcher.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';

export interface QuantizedTransformPacket {
  entityId: number;
  sequenceNumber: number;
  qx: number; // 16-bit integer
  qy: number;
  qz: number;
  rotYaw: number;
}

export class NetworkTransformReplication {
  public static readonly SCALE = 100.0; // 1cm precision

  public static quantize(entityId: number, seq: number, pos: Vector3, yaw: number): QuantizedTransformPacket {
    return {
      entityId,
      sequenceNumber: seq,
      qx: Math.round(pos.x * this.SCALE),
      qy: Math.round(pos.y * this.SCALE),
      qz: Math.round(pos.z * this.SCALE),
      rotYaw: Math.round((yaw / (2 * Math.PI)) * 65535)
    };
  }

  public static dequantize(packet: QuantizedTransformPacket): { pos: Vector3; yaw: number } {
    return {
      pos: new Vector3(packet.qx / this.SCALE, packet.qy / this.SCALE, packet.qz / this.SCALE),
      yaw: (packet.rotYaw / 65535) * (2 * Math.PI)
    };
  }
}

export type RPCHandler = (senderId: string, payload: any) => void;

export class RPCDispatcher {
  private handlers = new Map<string, RPCHandler>();

  public register(rpcName: string, handler: RPCHandler): void {
    this.handlers.set(rpcName, handler);
  }

  public dispatch(rpcName: string, senderId: string, payload: any): boolean {
    const handler = this.handlers.get(rpcName);
    if (handler) {
      handler(senderId, payload);
      return true;
    }
    return false;
  }
}
