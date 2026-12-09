import { Point } from "../../canvas/Layer.tsx";
import { InstrumentContext } from "../Instrument.tsx";

type drawFn = (from: Point, to: Point, context: InstrumentContext, lineWidth: number) => void;

export class Shape {
    public readonly id: string;
    public readonly label: string;

    constructor(id: string, label: string, draw: drawFn) {
        this.id = id;
        this.label = label;
        this.draw = draw;
    }

    public draw(from: Point, to: Point, context: InstrumentContext, lineWidth: number): void { };
}

const lineDraw = (from: Point, to: Point, context: InstrumentContext, lineWidth: number) => {
    context.layer.drawLine(from, to, {
        color: context.color,
        size: lineWidth,
    });
}

const rectDraw = (from: Point, to: Point, context: InstrumentContext, lineWidth: number) => {
    const x = Math.min(from.x, to.x);
    const y = Math.min(from.y, to.y);
    const width = Math.abs(to.x - from.x);
    const height = Math.abs(to.y - from.y);

    context.layer.drawRect(x, y, width, height, {
        strokeColor: context.color,
        lineWidth,
    });
}

const elDraw = (from: Point, to: Point, context: InstrumentContext, lineWidth: number) => {
    const rx = Math.abs(to.x - from.x);
    const ry = Math.abs(to.y - from.y);

    context.layer.drawEllipse(from, rx, ry, {
        strokeColor: context.color,
        lineWidth,
    });
}

export const LineShape = new Shape("line", "Line", lineDraw);

export const RectangleShape = new Shape("rectangle", "Rectangle", rectDraw);

export const EllipseShape = new Shape("ellipse", "Ellipse", elDraw);
