import { Component, ReactNode } from "react";
import { Shape } from "./Shape.ts";

export interface ShapeToolPanelProps {
  shapes: ReadonlyArray<Shape>;
  selectedShape: Shape | null;
  onSelectShape: (shape: Shape) => void;
}

interface ShapeToolPanelState {
  selectedShape: Shape | null;
}

export class ShapeToolPanel extends Component<ShapeToolPanelProps, ShapeToolPanelState> {
  constructor(props: ShapeToolPanelProps) {
    super(props);
    this.state = { selectedShape: props.selectedShape };
  }

  private handleSelect = (shape: Shape): void => {
    this.props.onSelectShape(shape);
    this.setState({ selectedShape: shape });
  };

  public render(): ReactNode {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: 12 }}>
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
