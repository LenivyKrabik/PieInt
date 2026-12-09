import { Instrument, InstrumentId } from "./Instrument.tsx";
import { ColorInstrument } from "./ColorInstrument.ts";
import { BrushTool } from "./tools/BrushTool.tsx";
import { ColorPaletteTool } from "./tools/ColorPaletteTool.tsx";
import { EraserTool } from "./tools/EraserTool.tsx";
import { PipetteTool } from "./tools/Pipette.ts";
import { ShapeTool } from "./tools/ShapeTool.tsx";

export class InstrumentCatalog {
    private static readonly COLOR_INSTRUMENTS: ReadonlyArray<ColorInstrument> = [
        new PipetteTool(),
        new ColorPaletteTool(),
    ]
    private static readonly DEFAULT_INSTRUMENTS: ReadonlyArray<Instrument> = [
        new BrushTool(),
        new EraserTool(),
        new Instrument({ id: "selection", label: "Selection tool" }),
        new Instrument({ id: "bucket", label: "Bucket" }),
        new ShapeTool(),
        ...this.COLOR_INSTRUMENTS,
    ];

    public static getAll(): ReadonlyArray<Instrument> {
        return InstrumentCatalog.DEFAULT_INSTRUMENTS;
    }

    public static getColorInstruments(): ReadonlyArray<ColorInstrument> {
        return InstrumentCatalog.COLOR_INSTRUMENTS;
    }

    public static findById(id: InstrumentId): Instrument | undefined {
        return InstrumentCatalog.DEFAULT_INSTRUMENTS.find((instrument) => instrument.id === id);
    }
}

