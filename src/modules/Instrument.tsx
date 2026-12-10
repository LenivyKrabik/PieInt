import { Layer, type Point } from "../canvas/Layer.tsx";
export { type Point };
import { ReactNode } from "react"

export type InstrumentId =
    | "brush"
    | "eraser"
    | "shape"
    | "pipette"
    | "palette"
    | "save";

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

export abstract class Instrument {
    public readonly id: InstrumentId;
    public readonly label: string;
    public readonly hasDetailsPanel: boolean;

    constructor(config: InstrumentConfig) {
        this.id = config.id;
        this.label = config.label;
        this.hasDetailsPanel = config.hasDetailsPanel ?? false;
    }

    public abstract onPointerDown(_point: Point, _context: InstrumentContext): void;

    public abstract onPointerMove(_point: Point, _context: InstrumentContext): void;

    public abstract onPointerUp(_point: Point, _context: InstrumentContext): void;

    public abstract onPointerCancel(_context: InstrumentContext): void;

    public renderSidePanel(): ReactNode {
        return (
            <div />
        );
    }
}
