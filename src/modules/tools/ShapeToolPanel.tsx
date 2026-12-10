import { Component, ReactNode, ChangeEvent } from "react";
import { EllipseShape, LineShape, RectangleShape, Shape, type Point } from "./Shape.ts";
export { EllipseShape, LineShape, RectangleShape, Shape, type Point };

export interface ShapeToolPanelProps {
    shapes: ReadonlyArray<Shape>;
    selectedShape: Shape | null;
    onSelectShape: (shape: Shape) => void;
    width: number;
    onWidthChange: (val: number) => void;
    fill: boolean;
    onFillChange: (val: boolean) => void;
}

interface ShapeToolPanelState {
    selectedShape: Shape | null;
    width: number;
    fill: boolean;
}

export class ShapeToolPanel extends Component<ShapeToolPanelProps, ShapeToolPanelState> {
    constructor(props: ShapeToolPanelProps) {
        super(props);
        this.state = {
            selectedShape: props.selectedShape,
            width: this.props.width,
            fill: this.props.fill
        };
    }

    private handleSelect = (shape: Shape): void => {
        this.props.onSelectShape(shape);
        this.setState({ selectedShape: shape });
    };

    private handleWidthChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const val = Number(e.target.value);
        this.setState({ width: val })
        this.props.onWidthChange(val);
    }

    private handleFillButton = (e: ChangeEvent<HTMLInputElement>): void => {
        const val = e.target.checked;
        this.setState({ fill: val });
        this.props.onFillChange(val);
    }

    public render(): ReactNode {
        return (
            <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: 12 }}>
                <label htmlFor="width">Width</label>
                <input className="slider" id="width" type="range" min="1" max="100" value={this.state.width} onChange={this.handleWidthChange} />
                <div style={{ display: "flex", flexDirection: "row", gap: 10, alignItems: "center" }}>
                    <label htmlFor="fill" style={{ width: "auto" }}>Fill</label>
                    <input className="fill-check" id="fill" type="checkbox" onChange={this.handleFillButton} />
                </div>

                {this.props.shapes.map((shape) => (
                    <button
                        key={shape.id}
                        type="button"
                        onClick={() => this.handleSelect(shape)}
                        style={{
                            padding: "6px 10px",
                            cursor: "pointer",
                            fontWeight: this.state.selectedShape?.id === shape.id ? 700 : 400,
                        }}
                    >
                        {shape.label}
                    </button>
                ))}
            </div>
        );
    }
}
