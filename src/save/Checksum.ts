/**
 * Checksum.ts
 * CRC32 Checksum algorithm for validating save game data integrity.
 */

export class Checksum {
  private static table: Uint32Array | null = null;

  private static makeTable(): Uint32Array {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c;
    }
    return table;
  }

  public static crc32(str: string): number {
    if (!this.table) {
      this.table = this.makeTable();
    }
    let crc = 0 ^ (-1);
    for (let i = 0; i < str.length; i++) {
      crc = (crc >>> 8) ^ this.table[(crc ^ str.charCodeAt(i)) & 0xff];
    }
    return (crc ^ (-1)) >>> 0;
  }
}
