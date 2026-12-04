import { Component, ReactNode, createRef, RefObject } from "react";
import { CanvasStage } from "./components/CanvasStage.tsx";
import { LoadPictureOverlay } from "./components/LoadPictureOverlay.tsx";
import { ToolDetailsPanel } from "./components/ToolDetailsPanel.tsx";
import { ToolPanel } from "./components/ToolPanel.tsx";
import { Instrument, InstrumentId } from "./modules/Instrument.ts";
import { InstrumentCatalog } from "./modules/InstrumentCatalog.ts";
import { PictureFileManager } from "./modules/PictureFileManager.ts";
import "./styles/App.css";

interface AppState {
  activeInstrumentId: InstrumentId;
  isDetailsPanelOpen: boolean;
  isLoadOverlayOpen: boolean;
}

export class App extends Component<Record<string, never>, AppState> {
  private readonly instruments: ReadonlyArray<Instrument> = InstrumentCatalog.getAll();
  private readonly fileManager: PictureFileManager = new PictureFileManager();
  private readonly canvasRef: RefObject<CanvasStage | null> = createRef();

  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      activeInstrumentId: this.instruments[0].id,
      isDetailsPanelOpen: false,
      isLoadOverlayOpen: true,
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

  private handleLoadPicture = async (): Promise<void> => {
    try {
      const image = await this.fileManager.load();
      if (!image) return;

      this.canvasRef.current?.putImage(image);
      image.close();
      this.setState({ isLoadOverlayOpen: false });
    } catch (error) {
      console.error("Failed to load picture:", error);
    }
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
        <CanvasStage ref={this.canvasRef} activeInstrument={activeInstrument} />
        {this.state.isLoadOverlayOpen &&<LoadPictureOverlay onLoadClick={this.handleLoadPicture} />}
      </div>
    );
  }
}
