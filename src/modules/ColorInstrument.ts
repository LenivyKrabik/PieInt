import { Instrument, type InstrumentConfig, type InstrumentId, type InstrumentContext, type Point } from "./Instrument.tsx";
export { Instrument, type InstrumentConfig, type InstrumentId, type InstrumentContext, type Point };

export abstract class ColorInstrument extends Instrument {
    protected r: number = 0;
    protected g: number = 0;
    protected b: number = 0;

    constructor(config: InstrumentConfig) {
        super(config);
    }

    // When this tool changes color
    public onColorChange?: (color: string, source: ColorInstrument) => void;

    // When someone else changes color
    public handleColorChange(r: number, g: number, b: number): void {
        this.r = r;
        this.g = g;
        this.b = b;
    }

    protected getColor(): string {
        return `rgb(${this.r}, ${this.g}, ${this.b})`;
    }

}