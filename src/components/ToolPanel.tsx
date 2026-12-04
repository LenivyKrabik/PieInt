import { Component, ReactNode } from "react";
import { Instrument, InstrumentId } from "../modules/Instrument.ts";
import { ToolButton } from "./ToolButton.tsx";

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
          {instruments.map((instrument, index) => {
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

