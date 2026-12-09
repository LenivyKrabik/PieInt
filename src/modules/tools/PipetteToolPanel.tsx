import { Component, ReactNode } from "react";

export interface PipetteToolPanelProps {
    color: string;
}

export class PipetteToolPanel extends Component<PipetteToolPanelProps> {
    public render(): ReactNode {
        return (
            <div style={{ padding: 12 }}>
                <div className="show-color" style={{ backgroundColor: this.props.color, }} />
            </div>
        );
    }
}

