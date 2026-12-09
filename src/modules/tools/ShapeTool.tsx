import { ReactNode } from "react";
import { Point } from "../../canvas/Layer.tsx";
import { Instrument, InstrumentContext } from "../Instrument.tsx";
import { EllipseShape, LineShape, RectangleShape, Shape } from "./Shape.ts";
import { ShapeToolPanel } from "./ShapeToolPanel.tsx";

export class ShapeTool extends Instrument {
    private static readonly SHAPES: ReadonlyArray<Shape> = [
        LineShape,
        RectangleShape,
        EllipseShape,
    ];

    private selectedShape: Shape | null = null;
    private startPoint: Point | null = null;
    private baseSnapshot: ImageData | null = null;

    private lineWidth: number = 3;
    private fill: boolean = false;

    constructor() {
        super({ id: "shape", label: "Shape tool", hasDetailsPanel: true });
    }

    private handleSelectShape = (shape: Shape): void => {
        this.selectedShape = shape;
    };

    private handleWidthChange = (val: number): void => {
        this.lineWidth = val;
    }

    private handleFillChange = (val: boolean): void => {
        this.fill = val;
    }

    public override renderSidePanel = (): ReactNode => {
        return (
            <ShapeToolPanel
                shapes={ShapeTool.SHAPES}
                selectedShape={this.selectedShape}
                onSelectShape={this.handleSelectShape}
                width={this.lineWidth}
                onWidthChange={this.handleWidthChange}
                fill={this.fill}
                onFillChange={this.handleFillChange}
            />
        );
    };

    public override onPointerDown(point: Point, context: InstrumentContext): void {
        if (!this.selectedShape) return;

        this.startPoint = point;
        this.baseSnapshot = context.layer.getSnapshot();
    }

    public override onPointerMove(point: Point, context: InstrumentContext): void {
        if (!this.selectedShape || !this.startPoint || !this.baseSnapshot) return;

        context.layer.loadSnapshot(this.baseSnapshot);
        this.selectedShape.draw(this.startPoint, point, { color: context.color, lineWidth: this.lineWidth, fill: this.fill, layer: context.layer });
    }

    public override onPointerUp(_point: Point, _context: InstrumentContext): void {
        this.reset();
    }

    public override onPointerCancel(context: InstrumentContext): void {
        if (this.baseSnapshot) context.layer.loadSnapshot(this.baseSnapshot);
        this.reset();
    }

    private reset(): void {
        this.startPoint = null;
        this.baseSnapshot = null;
    }
}
