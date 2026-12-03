import { Component, ReactNode } from "react";
import { CanvasStage } from "./components/CanvasStage.tsx";
import { ToolDetailsPanel } from "./components/ToolDetailsPanel.tsx";
import { ToolPanel } from "./components/ToolPanel.tsx";
import { Instrument, InstrumentCatalog, InstrumentId } from "./models/Instrument.ts";
import "./styles/App.css";

interface AppState {
  activeInstrumentId: InstrumentId;
  isDetailsPanelOpen: boolean;
}

export class App extends Component<Record<string, never>, AppState> {
  private readonly instruments: ReadonlyArray<Instrument> = InstrumentCatalog.getAll();

  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      activeInstrumentId: this.instruments[0].id,
      isDetailsPanelOpen: false,
    };
  }

  private handleSelectInstrument = (instrumentId: InstrumentId): void => {
    const selectedInstrument = InstrumentCatalog.findById(instrumentId);
    if (!selectedInstrument) {
      return;
    }

    this.setState((prevState) => {
      if (!selectedInstrument.hasDetailsPanel) {
        return {
          activeInstrumentId: selectedInstrument.id,
          isDetailsPanelOpen: false,
        };
      }

      const isSameInstrument = prevState.activeInstrumentId === selectedInstrument.id;
      return {
        activeInstrumentId: selectedInstrument.id,
        isDetailsPanelOpen: isSameInstrument ? !prevState.isDetailsPanelOpen : true,
      };
    });
  };

  public render(): ReactNode {
    const activeInstrument = InstrumentCatalog.findById(this.state.activeInstrumentId);

    return (
      <div className="workspace">
        <div className="tool-dock">
          <ToolPanel
            instruments={this.instruments}
            activeInstrumentId={this.state.activeInstrumentId}
            onSelectInstrument={this.handleSelectInstrument}
          />
          {this.state.isDetailsPanelOpen &&
            <ToolDetailsPanel instrument={activeInstrument} />
          }

        </div>
        <CanvasStage />
      </div>
    );
  }
}
