import { ReactNode } from "react";
import { Instrument, type Point, type InstrumentContext } from "../Instrument.tsx";
import { SaveToolPanel } from "./SaveToolPanel.tsx";

export class SaveTool extends Instrument {
    public onSave?: (format: string) => void;

    constructor() {
        super({ id: "save", label: "Save", hasDetailsPanel: true });
    }

    private handleSave = (format: string): void => {
        this.onSave?.(format);
    };

    public override renderSidePanel = (): ReactNode => {
        return <SaveToolPanel onSave={this.handleSave} />;
    };

    public override onPointerDown(_point: Point, _context: InstrumentContext): void { };

    public override onPointerMove(_point: Point, _context: InstrumentContext): void { };

    public override onPointerUp(_point: Point, _context: InstrumentContext): void { };

    public override onPointerCancel(_context: InstrumentContext): void { };
}

