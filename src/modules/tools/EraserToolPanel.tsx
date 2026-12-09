import { Component, ReactNode, ChangeEvent } from "react";

export interface EraserToolPanelProps {
    brushSize: number;
    onSizeChange: (val: number) => void;
    brushOpacity: number;
    onOpacityChange: (val: number) => void;
}

interface EraserToolPanelState {
    brushSize: number;
    brushOpacity: number;
}

export class EraserToolPanel extends Component<EraserToolPanelProps, EraserToolPanelState> {
    constructor(props: EraserToolPanelProps) {
        super(props);
        this.state = {
            brushSize: this.props.brushSize,
            brushOpacity: this.props.brushOpacity
        };
    }

    private handleSizeChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const val = Number(e.target.value);
        this.props.onSizeChange(val);
        this.setState({ brushSize: val })
    };

    private handleOpacityChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const val = Number(e.target.value);
        this.props.onOpacityChange(val);
        this.setState({ brushOpacity: val })
    };



    public render(): ReactNode {
        return (
            <>
                <label htmlFor="size">Size</label>
                <input className="slider" id="size" type="range" min="1" max="100" value={this.state.brushSize} onChange={this.handleSizeChange} />
                <label htmlFor="opacity">Opacity</label>
                <input className="slider" id="opacity" type="range" min="0" max="100" value={this.state.brushOpacity} onChange={this.handleOpacityChange} />

            </>
        )
    }
}