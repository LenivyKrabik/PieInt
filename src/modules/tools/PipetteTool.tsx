import { ReactNode } from "react";
import { ColorInstrument, InstrumentContext } from "../ColorInstrument.ts";
import { PipetteToolPanel } from "./PipetteToolPanel.tsx";

export interface Point {
    x: number;
    y: number;
}

export class PipetteTool extends ColorInstrument {
    private isActive: boolean = false;

    constructor() {
        super({ id: "pipette", label: "Pipette", hasDetailsPanel: true });
    }

    public override renderSidePanel = (): ReactNode => {
        return <PipetteToolPanel color={this.getColor()} />;
    };

    public override onPointerDown(point: Point, context: InstrumentContext): void {
        this.isActive = true;
        const color = context.layer.getPixelColor(point);
        if (!color) return;

        const { r, g, b } = color;
        this.handleColorChange(r, g, b);
        this.onColorChange?.(this.getColor(), this);
    }

    public override onPointerMove(point: Point, context: InstrumentContext): void {
        if (!this.isActive) return;
        this.onPointerDown(point, context);
    }

    public override onPointerUp(_point: Point, _context: InstrumentContext): void {
        this.isActive = false;
    }

    public override onPointerCancel(_context: InstrumentContext): void {
        this.isActive = false;
    };
}

