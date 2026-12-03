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

export class Instrument {
  public readonly id: InstrumentId;
  public readonly label: string;
  public readonly hasDetailsPanel: boolean;

  constructor(config: InstrumentConfig) {
    this.id = config.id;
    this.label = config.label;
    this.hasDetailsPanel = config.hasDetailsPanel ?? false;
  }
}

export class InstrumentCatalog {
  private static readonly DEFAULT_INSTRUMENTS: ReadonlyArray<Instrument> = [
    new Instrument({ id: "brush", label: "Brush", hasDetailsPanel: true }),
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
