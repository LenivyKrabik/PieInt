import { Layer, Point } from "../canvas/Layer.tsx";
import { ReactNode } from "react"

export type InstrumentId =
  | "brush"
  | "eraser"
  | "selection"
  | "bucket"
  | "shape"
  | "pipette"
  | "palette";

export type InstrumentGroup = "tool" | "color";

export interface InstrumentConfig {
  id: InstrumentId;
  label: string;
  hasDetailsPanel?: boolean;
}

export interface InstrumentContext {
  layer: Layer;
  color: string;
}

export class Instrument {
  public readonly id: InstrumentId;
  public readonly label: string;
  public readonly hasDetailsPanel: boolean;

  constructor(config: InstrumentConfig) {
    this.id = config.id;
    this.label = config.label;
    this.hasDetailsPanel = config.hasDetailsPanel ?? false;
  }

  public onPointerDown(_point: Point, _context: InstrumentContext): void { }

  public onPointerMove(_point: Point, _context: InstrumentContext): void { }

  public onPointerUp(_point: Point, _context: InstrumentContext): void { }

  public onPointerCancel(_context: InstrumentContext): void { }

  public renderSidePanel(): ReactNode {
    return (
      <div />
    );
  }
}
