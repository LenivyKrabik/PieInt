import { Component, createRef, PointerEventHandler, ReactNode, RefObject, ChangeEvent } from "react";

export interface BrushToolPanelProps {
    brushSize: number;
    onSizeChange: (val: number) => void;
    brushOpacity: number;
    onOpacityChange: (val: number) => void;
}

interface BrushToolPanelState {
    brushSize: number;
    brushOpacity: number;
}

export class BrushToolPanel extends Component<BrushToolPanelProps, BrushToolPanelState> {
    constructor(props: BrushToolPanelProps) {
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
                <input id="size" type="range" min="0" max="100" value={this.state.brushSize} onChange={this.handleSizeChange} />
                <label htmlFor="size">Size</label>
                <input id="opacity" type="range" min="0" max="100" value={this.state.brushOpacity} onChange={this.handleOpacityChange} />
                <label htmlFor="opacity">Opacity</label>
            </>
        )
    }
}