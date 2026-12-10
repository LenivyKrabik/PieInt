import { ReactNode } from "react";
import { ColorPaletteToolPanel } from "./ColorPaletteToolPanel.tsx";
import { ColorInstrument, Instrument, type InstrumentConfig, type InstrumentId, type InstrumentContext, type Point } from "../ColorInstrument.ts";
export { ColorInstrument, Instrument, type InstrumentConfig, type InstrumentId };

export class ColorPaletteTool extends ColorInstrument {
    constructor() {
        super({ id: "palette", label: "Color palette", hasDetailsPanel: true });
    }

    public override handleColorChange = (r: number, g: number, b: number): void => {
        this.r = r;
        this.g = g;
        this.b = b;
        this.onColorChange?.(this.getColor(), this);
    };

    public override renderSidePanel = (): ReactNode => {
        return (
            <ColorPaletteToolPanel
                r={this.r}
                g={this.g}
                b={this.b}
                onColorChange={this.handleColorChange}
            />
        );
    };

    public override onPointerDown(_point: Point, _context: InstrumentContext): void { };

    public override onPointerMove(_point: Point, _context: InstrumentContext): void { };

    public override onPointerUp(_point: Point, _context: InstrumentContext): void { };

    public override onPointerCancel(_context: InstrumentContext): void { };

}

