import { Component, createRef, ReactNode, RefObject } from "react";
import { Layer } from "../canvas/Layer.tsx";

export class CanvasStage extends Component {
  private readonly layerRef: RefObject<Layer | null> = createRef();

  public getLayer(): Layer | null {
    return this.layerRef.current;
  }

  public render(): ReactNode {
    return (
      <main className="canvas-stage" aria-label="Workspace canvas">
        <div className="canvas-frame">
          <Layer ref={this.layerRef} />
        </div>
      </main>
    );
  }
}
