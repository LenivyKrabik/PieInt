import { Component, createRef, PointerEventHandler, ReactNode, RefObject } from "react";

export interface Point {
  x: number;
  y: number;
}

export interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface StrokeStyle {
  color: string;
  size: number;
  opacity?: number;
}

export interface ShapeStyle {
  strokeColor?: string;
  fillColor?: string;
  lineWidth?: number;
  opacity?: number;
}

export interface LayerProps {
  width?: number;
  height?: number;
  className?: string;
  onPointerDown?: PointerEventHandler<HTMLCanvasElement>;
  onPointerMove?: PointerEventHandler<HTMLCanvasElement>;
  onPointerUp?: PointerEventHandler<HTMLCanvasElement>;
  onPointerCancel?: PointerEventHandler<HTMLCanvasElement>;
}

export class Layer extends Component<LayerProps> {
  private static readonly DEFAULT_WIDTH = 960;
  private static readonly DEFAULT_HEIGHT = 640;

  private readonly canvasRef: RefObject<HTMLCanvasElement | null> = createRef();
  private ctx: CanvasRenderingContext2D | null = null;

  //------------Component lifecycle------------

  public componentDidMount(): void {
    const canvas = this.canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) throw new Error("Failed to acquire 2D rendering context from canvas.");

    this.ctx = context;
    this.ctx.lineCap = "round";
    this.ctx.lineJoin = "round";
  }

  public render(): ReactNode {
    const width = this.props.width ?? Layer.DEFAULT_WIDTH;
    const height = this.props.height ?? Layer.DEFAULT_HEIGHT;

    return (
      <canvas
        ref={this.canvasRef}
        className={"editor-canvas"}
        width={width}
        height={height}
        onPointerDown={this.props.onPointerDown}
        onPointerMove={this.props.onPointerMove}
        onPointerUp={this.props.onPointerUp}
        onPointerCancel={this.props.onPointerCancel}
      />
    );
  }

  //------------Getters------------

  public get width(): number {
    return this.canvasRef.current?.width ?? this.props.width ?? Layer.DEFAULT_WIDTH;
  }

  public get height(): number {
    return this.canvasRef.current?.height ?? this.props.height ?? Layer.DEFAULT_HEIGHT;
  }

  // Safeguards incase someone uses elements methods before it completes render + componentDidMount
  // Porbably fine to remove actually
  private getCanvas(): HTMLCanvasElement {
    const canvas = this.canvasRef.current;
    if (!canvas) {
      throw new Error("Layer canvas is not mounted.");
    }
    return canvas;
  }

  private getContext(): CanvasRenderingContext2D {
    if (!this.ctx) {
      throw new Error("Layer 2D rendering context is not initialized.");
    }
    return this.ctx;
  }





  // ------------Layer manipulations------------

  /** Clean up portion of canvas. Cleans all if no coords are given */
  public clear(x1: number = 0, y1: number = 0, x2: number = this.width, y2: number = this.height): void {
    this.getContext().clearRect(x1, y1, x2, y2);
  }

  /** Draws a single circular dot at the given point. */
  public drawPoint(point: Point, style: StrokeStyle): void {
    if (style.size <= 0) return;

    this.withSavedState((ctx) => {
      this.applyOpacity(ctx, style.opacity);
      ctx.fillStyle = style.color;
      ctx.beginPath();
      ctx.arc(point.x, point.y, style.size / 2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  /** Draws a smooth line segment between two points. */
  public drawLine(from: Point, to: Point, style: StrokeStyle): void {
    if (style.size <= 0) return;

    this.withSavedState((ctx) => {
      this.applyOpacity(ctx, style.opacity);
      ctx.strokeStyle = style.color;
      ctx.lineWidth = style.size;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    });
  }

  /** Draws a continuous multi-point stroke in a single pass so opacity does not stack on itself. */
  public drawStroke(points: ReadonlyArray<Point>, style: StrokeStyle): void {
    if (points.length === 0 || style.size <= 0) return;

    if (points.length === 1) {
      this.drawPoint(points[0], style);
      return;
    }

    this.withSavedState((ctx) => {
      this.applyOpacity(ctx, style.opacity);
      ctx.strokeStyle = style.color;
      ctx.lineWidth = style.size;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.stroke();
    });
  }

  /** Draws a rectangle supporting stroke, fill, or both. */
  public drawRect(x: number, y: number, width: number, height: number, style: ShapeStyle): void {
    this.withSavedState((ctx) => {
      this.applyOpacity(ctx, style.opacity);
      ctx.beginPath();
      ctx.rect(x, y, width, height);
      this.paintPath(ctx, style);
    });
  }

  /** Draws an ellipse supporting stroke, fill, or both. */
  public drawEllipse(center: Point, radiusX: number, radiusY: number, style: ShapeStyle): void {
    const rx = Math.abs(radiusX);
    const ry = Math.abs(radiusY);
    if (rx === 0 && ry === 0) return;

    this.withSavedState((ctx) => {
      this.applyOpacity(ctx, style.opacity);
      ctx.beginPath();
      ctx.ellipse(center.x, center.y, rx, ry, 0, 0, Math.PI * 2);
      this.paintPath(ctx, style);
    });
  }

  /** Erases a circular area to transparency at the given point. */
  public erasePoint(point: Point, style: StrokeStyle): void {
    this.withSavedState((ctx) => {
      ctx.globalCompositeOperation = "destination-out";
      this.drawPoint(point, style);
    });
  }

  /** Erases along a line segment to transparency. */
  public eraseLine(from: Point, to: Point, style: StrokeStyle): void {
    this.withSavedState((ctx) => {
      ctx.globalCompositeOperation = "destination-out";
      this.drawLine(from, to, style);
    });
  }

  /** Erases a continuous multi-point stroke in a single pass so opacity does not stack on itself. */
  public eraseStroke(points: ReadonlyArray<Point>, style: StrokeStyle): void {
    this.withSavedState((ctx) => {
      ctx.globalCompositeOperation = "destination-out";
      this.drawStroke(points, style)
    });
  }

  /** Reads the RGBA pixel value at the given point, or null if out of bounds. */
  public getPixelColor(point: Point): RgbaColor | null {
    const px = Math.floor(point.x);
    const py = Math.floor(point.y);
    if (px < 0 || py < 0 || px >= this.width || py >= this.height) {
      return null;
    }

    const { data } = this.getContext().getImageData(px, py, 1, 1);
    return {
      r: data[0],
      g: data[1],
      b: data[2],
      a: data[3],
    };
  }

  /** Writes a single RGBA pixel at the given point if inside bounds. */
  public setPixelColor(point: Point, color: RgbaColor): void {
    const px = Math.floor(point.x);
    const py = Math.floor(point.y);
    if (px < 0 || py < 0 || px >= this.width || py >= this.height) {
      return;
    }

    const ctx = this.getContext();
    const imageData = ctx.createImageData(1, 1);
    imageData.data[0] = color.r;
    imageData.data[1] = color.g;
    imageData.data[2] = color.b;
    imageData.data[3] = color.a;
    ctx.putImageData(imageData, px, py);
  }

  /** Captures pixel data for a rectangular region. */
  public getRegion(x: number, y: number, width: number, height: number): ImageData {
    return this.getContext().getImageData(x, y, width, height);
  }

  /** Writes pixel data back onto the canvas at the specified origin. */
  public putRegion(imageData: ImageData, x = 0, y = 0): void {
    this.getContext().putImageData(imageData, x, y);
  }

  public putImage(image: CanvasImageSource, x: number = 0, y: number = 0) {
    this.getContext().drawImage(image, x, y);
  }

  /** Captures a full-canvas pixel snapshot. */
  public getSnapshot(): ImageData {
    return this.getRegion(0, 0, this.width, this.height);
  }

  /** Load a previously captured full-canvas snapshot. */
  public loadSnapshot(snapshot: ImageData): void {
    this.putRegion(snapshot, 0, 0);
  }

  public setSize(width: number = this.width, height: number = this.height): void {
    if (!this.canvasRef.current) throw new Error("Canvas wasn't initialized yet. Can't change size");
    this.canvasRef.current.width = width;
    this.canvasRef.current.height = height;
  }



  //------------Helper functions------------
  private paintPath(ctx: CanvasRenderingContext2D, style: ShapeStyle): void {
    if (style.fillColor) {
      ctx.fillStyle = style.fillColor;
      ctx.fill();
    }

    if (style.strokeColor) {
      ctx.strokeStyle = style.strokeColor;
      ctx.lineWidth = style.lineWidth ?? 1;
      ctx.stroke();
    }
  }

  private applyOpacity(ctx: CanvasRenderingContext2D, opacity?: number): void {
    if (opacity !== undefined) {
      ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
    }
  }

  private withSavedState(operation: (ctx: CanvasRenderingContext2D) => void): void {
    const ctx = this.getContext();
    ctx.save();
    try {
      operation(ctx);
    } finally {
      ctx.restore();
    }
  }

  /** Converts viewport coordinates into canvas pixel coordinates. */
  public toCanvasPoint(clientX: number, clientY: number): Point {
    const canvas = this.getCanvas();
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return { x: 0, y: 0 };
    }

    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  }
}
