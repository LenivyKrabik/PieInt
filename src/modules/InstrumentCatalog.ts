import { Instrument, InstrumentId } from "./Instrument.tsx";
import { BrushTool } from "./tools/BrushTool.tsx";

export class InstrumentCatalog {
  private static readonly DEFAULT_INSTRUMENTS: ReadonlyArray<Instrument> = [
    new BrushTool(),
    new Instrument({ id: "eraser", label: "Eraser" }),
    new Instrument({ id: "selection", label: "Selection tool" }),
    new Instrument({ id: "bucket", label: "Bucket" }),
    new Instrument({ id: "shape", label: "Shape tool" }),
    new Instrument({ id: "pipette", label: "Pipette" }),
    new Instrument({ id: "palette", label: "Color palette" }),
  ];

  public static getAll(): ReadonlyArray<Instrument> {
    return InstrumentCatalog.DEFAULT_INSTRUMENTS;
  }

  public static findById(id: InstrumentId): Instrument | undefined {
    return InstrumentCatalog.DEFAULT_INSTRUMENTS.find((instrument) => instrument.id === id);
  }
}

