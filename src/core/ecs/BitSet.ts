/**
 * BitSet.ts
 * High-performance arbitrary-length BitSet for component masks and entity query matching.
 * Backed by 32-bit unsigned integer arrays.
 */

export class BitSet {
  private words: Uint32Array;
  private wordCount: number;

  constructor(initialBits: number = 64) {
    this.wordCount = Math.ceil(initialBits / 32);
    this.words = new Uint32Array(this.wordCount);
  }

  public clone(): BitSet {
    const bs = new BitSet(this.wordCount * 32);
    bs.words.set(this.words);
    return bs;
  }

  public copy(other: BitSet): this {
    this.ensureCapacity(other.wordCount * 32);
    this.words.fill(0);
    this.words.set(other.words);
    return this;
  }

  private ensureCapacity(bits: number): void {
    const requiredWords = Math.ceil((bits + 1) / 32);
    if (requiredWords > this.wordCount) {
      const newWords = new Uint32Array(requiredWords);
      newWords.set(this.words);
      this.words = newWords;
      this.wordCount = requiredWords;
    }
  }

  public set(bitIndex: number, value: boolean = true): this {
    this.ensureCapacity(bitIndex);
    const word = bitIndex >>> 5;
    const bit = 1 << (bitIndex & 31);
    if (value) {
      this.words[word] |= bit;
    } else {
      this.words[word] &= ~bit;
    }
    return this;
  }

  public get(bitIndex: number): boolean {
    const word = bitIndex >>> 5;
    if (word >= this.wordCount) return false;
    return (this.words[word] & (1 << (bitIndex & 31))) !== 0;
  }

  public has(bitIndex: number): boolean {
    return this.get(bitIndex);
  }

  public clear(): this {
    this.words.fill(0);
    return this;
  }

  /** Bitwise AND (this = this & other) */
  public and(other: BitSet): this {
    const minWords = Math.min(this.wordCount, other.wordCount);
    for (let i = 0; i < minWords; i++) {
      this.words[i] &= other.words[i];
    }
    for (let i = minWords; i < this.wordCount; i++) {
      this.words[i] = 0;
    }
    return this;
  }

  /** Bitwise OR (this = this | other) */
  public or(other: BitSet): this {
    this.ensureCapacity(other.wordCount * 32);
    for (let i = 0; i < other.wordCount; i++) {
      this.words[i] |= other.words[i];
    }
    return this;
  }

  /** Bitwise XOR (this = this ^ other) */
  public xor(other: BitSet): this {
    this.ensureCapacity(other.wordCount * 32);
    for (let i = 0; i < other.wordCount; i++) {
      this.words[i] ^= other.words[i];
    }
    return this;
  }

  /** Checks if this BitSet contains ALL bits set in the 'other' BitSet */
  public containsAll(other: BitSet): boolean {
    for (let i = 0; i < other.wordCount; i++) {
      const otherWord = other.words[i];
      if (otherWord === 0) continue;
      if (i >= this.wordCount) return false;
      if ((this.words[i] & otherWord) !== otherWord) {
        return false;
      }
    }
    return true;
  }

  /** Checks if this BitSet contains ANY bit set in the 'other' BitSet */
  public intersects(other: BitSet): boolean {
    const minWords = Math.min(this.wordCount, other.wordCount);
    for (let i = 0; i < minWords; i++) {
      if ((this.words[i] & other.words[i]) !== 0) {
        return true;
      }
    }
    return false;
  }

  /** Checks if this BitSet has no bits set */
  public isEmpty(): boolean {
    for (let i = 0; i < this.wordCount; i++) {
      if (this.words[i] !== 0) return false;
    }
    return true;
  }

  /** Counts total number of set bits (population count / Hamming weight) */
  public count(): number {
    let count = 0;
    for (let i = 0; i < this.wordCount; i++) {
      let v = this.words[i];
      v = v - ((v >>> 1) & 0x55555555);
      v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
      count += (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
    }
    return count;
  }

  /** Unique hash key representing the bit combination */
  public toKey(): string {
    return Array.from(this.words).map(w => w.toString(16).padStart(8, '0')).join('');
  }
}
