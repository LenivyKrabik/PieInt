import { Instrument, InstrumentContext } from "../Instrument.tsx";
import { ReactNode } from "react";
import { BrushToolPanel } from "./BrushToolPanel.tsx";

export interface Point {
    x: number;
    y: number;
}

export class BrushTool extends Instrument {
    private isDrawing = false;
    private points: Point[] = [];
    private baseSnapshot: ImageData | null = null;
    private brushSize: number = 5;
    private brushOpacity: number = 100;

    constructor() {
        super({ id: "brush", label: "Brush", hasDetailsPanel: true });
    }

    public override onPointerDown(point: Point, context: InstrumentContext): void {
        this.isDrawing = true;
        this.points = [point];
        this.baseSnapshot = context.layer.getSnapshot();

        context.layer.drawPoint(point, {
            color: context.color,
            size: this.brushSize,
            opacity: this.brushOpacity / 100
        });
    }

    public override onPointerMove(point: Point, context: InstrumentContext): void {
        if (!this.isDrawing || !this.baseSnapshot) return;

        this.points.push(point);
        context.layer.loadSnapshot(this.baseSnapshot);
        context.layer.drawStroke(this.points, {
            color: context.color,
            size: this.brushSize,
            opacity: this.brushOpacity / 100
        });
    }

    private handleSizeChange = (val: number): void => {
        this.brushSize = val;
    }
    private handleOpacityChange = (val: number): void => {
        this.brushOpacity = val;
    }



    public override renderSidePanel = (): ReactNode => {
        return (
            <BrushToolPanel brushSize={this.brushSize} brushOpacity={this.brushOpacity} onSizeChange={this.handleSizeChange} onOpacityChange={this.handleOpacityChange} />
        );
    }

    public override onPointerUp(_point: Point, _context: InstrumentContext): void {
        this.reset();
    }

    public override onPointerCancel(context: InstrumentContext): void {
        if (this.baseSnapshot) context.layer.loadSnapshot(this.baseSnapshot);
        this.reset();
    }

    private reset(): void {
        this.isDrawing = false;
        this.points = [];
        this.baseSnapshot = null;
    }
}
