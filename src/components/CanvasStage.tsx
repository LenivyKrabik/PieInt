import { Component, createRef, PointerEvent, ReactNode, RefObject } from "react";
import { Layer } from "../canvas/Layer.tsx";
import { Instrument, InstrumentContext } from "../modules/Instrument.ts";

interface CanvasStageProps {
    activeInstrument?: Instrument;
    activeColor: string;
}

export class CanvasStage extends Component<CanvasStageProps> {
    private readonly layerRef: RefObject<Layer | null> = createRef();

    public componentDidUpdate(prevProps: CanvasStageProps): void {
        if (prevProps.activeInstrument !== this.props.activeInstrument) {
            const context = this.createInstrumentContext();
            if (context) prevProps.activeInstrument?.onPointerCancel(context);
        }
    }

    public getLayer(): Layer | null {
        return this.layerRef.current;
    }

    public putImage(image: ImageBitmap): void {
        if (!this.layerRef.current) throw new Error("No canvas found. Something went wrong");
        this.layerRef.current.setSize(image.width, image.height);
        this.layerRef.current.putImage(image);
    }

    private createInstrumentContext(): InstrumentContext | null {
        const layer = this.layerRef.current;
        if (!layer) return null;

        return {
            layer,
            color: this.props.activeColor
        };
    }

    private handlePointerDown = (event: PointerEvent<HTMLCanvasElement>): void => {
        if (event.button !== 0) return;

        const context = this.createInstrumentContext();
        const instrument = this.props.activeInstrument;
        if (!context || !instrument) return;

        event.currentTarget.setPointerCapture(event.pointerId);
        const point = context.layer.toCanvasPoint(event.clientX, event.clientY);
        instrument.onPointerDown(point, context);
    };

    private handlePointerMove = (event: PointerEvent<HTMLCanvasElement>): void => {
        const context = this.createInstrumentContext();
        const instrument = this.props.activeInstrument;
        if (!context || !instrument) return;

        const point = context.layer.toCanvasPoint(event.clientX, event.clientY);
        instrument.onPointerMove(point, context);
    };

    private handlePointerUp = (event: PointerEvent<HTMLCanvasElement>): void => {
        const context = this.createInstrumentContext();
        const instrument = this.props.activeInstrument;
        if (!context || !instrument) return;

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }

        const point = context.layer.toCanvasPoint(event.clientX, event.clientY);
        instrument.onPointerUp(point, context);
    };

    private handlePointerCancel = (): void => {
        const context = this.createInstrumentContext();
        const instrument = this.props.activeInstrument;
        if (!context || !instrument) return;

        instrument.onPointerCancel(context);
    };

    public render(): ReactNode {
        return (
            <main className="canvas-stage" aria-label="Workspace canvas">
                <div className="canvas-frame">
                    <Layer
                        ref={this.layerRef}
                        onPointerDown={this.handlePointerDown}
                        onPointerMove={this.handlePointerMove}
                        onPointerUp={this.handlePointerUp}
                        onPointerCancel={this.handlePointerCancel}
                    />
                </div>
            </main>
        );
    }
}
