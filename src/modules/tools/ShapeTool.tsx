import { ReactNode } from "react";
import { Point } from "../../canvas/Layer.tsx";
import { Instrument, InstrumentContext } from "../Instrument.tsx";
import { EllipseShape, LineShape, RectangleShape, Shape } from "./Shape.ts";
import { ShapeToolPanel } from "./ShapeToolPanel.tsx";

export class ShapeTool extends Instrument {
    private static readonly DEFAULT_LINE_WIDTH = 3;
    private static readonly SHAPES: ReadonlyArray<Shape> = [
        LineShape,
        RectangleShape,
        EllipseShape,
    ];

    private selectedShape: Shape | null = null;
    private startPoint: Point | null = null;
    private baseSnapshot: ImageData | null = null;

    constructor() {
        super({ id: "shape", label: "Shape tool", hasDetailsPanel: true });
    }

    private handleSelectShape = (shape: Shape): void => {
        this.selectedShape = shape;
    };

    public override renderSidePanel = (): ReactNode => {
        return (
            <ShapeToolPanel
                shapes={ShapeTool.SHAPES}
                selectedShape={this.selectedShape}
                onSelectShape={this.handleSelectShape}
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
        this.selectedShape.draw(this.startPoint, point, context, ShapeTool.DEFAULT_LINE_WIDTH);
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
