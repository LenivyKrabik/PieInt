import { Point } from "../../canvas/Layer.tsx";
import { Instrument, InstrumentContext } from "../Instrument.tsx";
import { ReactNode, createRef, RefObject, ChangeEventHandler, ChangeEvent } from "react";
import { BrushToolPanel } from "./BrushToolPanel.tsx";

export class BrushTool extends Instrument {
  private isDrawing = false;
  private lastPoint: Point | null = null;
  private brushSize: number = 5;
  private brushOpacity: number = 100;

  constructor() {
    super({ id: "brush", label: "Brush", hasDetailsPanel: true });
  }

  public override onPointerDown(point: Point, context: InstrumentContext): void {
    this.isDrawing = true;
    this.lastPoint = point;

    context.layer.drawPoint(point, {
      color: context.color,
      size: this.brushSize,
      opacity: this.brushOpacity
    });
  }

  public override onPointerMove(point: Point, context: InstrumentContext): void {
    if (!this.isDrawing || !this.lastPoint) {
      return;
    }

    context.layer.drawLine(this.lastPoint, point, {
      color: context.color,
      size: this.brushSize,
      opacity: this.brushOpacity / 100
    });
    this.lastPoint = point;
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

  public override onPointerCancel(_context: InstrumentContext): void {
    this.reset();
  }

  private reset(): void {
    this.isDrawing = false;
    this.lastPoint = null;
  }
}
