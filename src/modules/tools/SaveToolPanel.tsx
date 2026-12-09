import { Component, ReactNode } from "react";

export interface SaveToolPanelProps {
    onSave: (format: string) => void;
}

export class SaveToolPanel extends Component<SaveToolPanelProps> {
    public render(): ReactNode {
        return (
            <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: 12 }}>
                <button
                    type="button"
                    onClick={() => this.props.onSave("bmp")}
                    style={{ padding: "6px 10px", cursor: "pointer" }}
                >
                    Save as BMP
                </button>
                <button
                    type="button"
                    onClick={() => this.props.onSave("png")}
                    style={{ padding: "6px 10px", cursor: "pointer" }}
                >
                    Save as PNG
                </button>
            </div>
        );
    }
}

