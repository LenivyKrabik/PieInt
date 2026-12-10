import { Component, ReactNode } from "react";
import { ToolButton, Instrument, InstrumentId } from "./ToolButton.tsx";

interface ToolPanelProps {
    instruments: ReadonlyArray<Instrument>;
    activeInstrumentId: InstrumentId;
    onSelectInstrument: (id: InstrumentId) => void;
}

export class ToolPanel extends Component<ToolPanelProps> {
    public render(): ReactNode {
        const { instruments, activeInstrumentId, onSelectInstrument } = this.props;

        return (
            <aside className="tool-panel" aria-label="Instrume  nts">
                <div className="tool-panel-list">
                    {instruments.map((instrument) => {
                        return (
                            <div key={instrument.id} className="tool-panel-item">
                                <ToolButton
                                    instrument={instrument}
                                    isActive={instrument.id === activeInstrumentId}
                                    onSelect={onSelectInstrument}
                                />
                            </div>
                        );
                    })}
                </div>
            </aside>
        );
    }
}

