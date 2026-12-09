import { Point } from "../../canvas/Layer.tsx";
import { Instrument, InstrumentContext } from "../Instrument.tsx";
import { ReactNode, createRef, RefObject, ChangeEventHandler, ChangeEvent } from "react";
import { EraserToolPanel } from "./EraserToolPanel.tsx";

export class EraserTool extends Instrument {
    private isDrawing = false;
    private points: Point[] = [];
    private baseSnapshot: ImageData | null = null;
    private brushSize: number = 5;
    private brushOpacity: number = 100;

    constructor() {
        super({ id: "eraser", label: "Eraser", hasDetailsPanel: true });
    }

    public override onPointerDown(point: Point, context: InstrumentContext): void {
        this.isDrawing = true;
        this.points = [point];
        this.baseSnapshot = context.layer.getSnapshot();

        context.layer.erasePoint(point, {
            color: context.color,
            size: this.brushSize,
            opacity: this.brushOpacity / 100
        });
    }

    public override onPointerMove(point: Point, context: InstrumentContext): void {
        if (!this.isDrawing || !this.baseSnapshot) return;

        this.points.push(point);
        context.layer.loadSnapshot(this.baseSnapshot);
        context.layer.eraseStroke(this.points, {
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
            <EraserToolPanel brushSize={this.brushSize} brushOpacity={this.brushOpacity} onSizeChange={this.handleSizeChange} onOpacityChange={this.handleOpacityChange} />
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
