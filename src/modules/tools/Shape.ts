import { Layer } from "../../canvas/Layer.tsx"

export interface Point {
    x: number;
    y: number;
}

interface ShapeContext {
    color: string;
    lineWidth: number;
    fill?: boolean;
    layer: Layer;
}

type drawFn = (from: Point, to: Point, context: ShapeContext) => void;

export class Shape {
    public readonly id: string;
    public readonly label: string;

    constructor(id: string, label: string, draw: drawFn) {
        this.id = id;
        this.label = label;
        this.draw = draw;
    }

    public draw(_from: Point, _to: Point, _context: ShapeContext): void { };
}

const lineDraw = (from: Point, to: Point, context: ShapeContext) => {
    context.layer.drawLine(from, to, {
        color: context.color,
        size: context.lineWidth,
    });
}

const rectDraw = (from: Point, to: Point, context: ShapeContext) => {
    const x = Math.min(from.x, to.x);
    const y = Math.min(from.y, to.y);
    const width = Math.abs(to.x - from.x);
    const height = Math.abs(to.y - from.y);

    context.layer.drawRect(x, y, width, height, {
        strokeColor: context.color,
        lineWidth: context.lineWidth,
        fillColor: context.fill ? context.color : undefined
    });
}

const elDraw = (from: Point, to: Point, context: ShapeContext) => {
    const rx = Math.abs(to.x - from.x);
    const ry = Math.abs(to.y - from.y);

    context.layer.drawEllipse(from, rx, ry, {
        strokeColor: context.color,
        lineWidth: context.lineWidth,
        fillColor: context.fill ? context.color : undefined
    });
}

export const LineShape = new Shape("line", "Line", lineDraw);

export const RectangleShape = new Shape("rectangle", "Rectangle", rectDraw);

export const EllipseShape = new Shape("ellipse", "Ellipse", elDraw);
