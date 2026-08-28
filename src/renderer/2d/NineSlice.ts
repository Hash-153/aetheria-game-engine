/**
 * NineSlice.ts
 * 9-Slice scalable texture component for responsive UI panels and borders.
 */

export interface NineSliceMargins {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export class NineSlice {
  public margins: NineSliceMargins;
  public sourceWidth: number;
  public sourceHeight: number;

  constructor(sourceWidth: number, sourceHeight: number, margins: NineSliceMargins) {
    this.sourceWidth = sourceWidth;
    this.sourceHeight = sourceHeight;
    this.margins = margins;
  }
}
