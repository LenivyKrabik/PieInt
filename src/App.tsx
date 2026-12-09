import { Component, ReactNode, createRef, RefObject } from "react";
import { CanvasStage } from "./components/CanvasStage.tsx";
import { LoadPictureOverlay } from "./components/LoadPictureOverlay.tsx";
import { ToolDetailsPanel } from "./components/ToolDetailsPanel.tsx";
import { ToolPanel } from "./components/ToolPanel.tsx";
import { Instrument, InstrumentId } from "./modules/Instrument.tsx";
import { InstrumentCatalog } from "./modules/InstrumentCatalog.ts";
import { PictureFileManager } from "./modules/PictureFileManager.ts";
import { SaveTool } from "./modules/tools/SaveTool.tsx";
import { ColorInstrument } from "./modules/ColorInstrument.ts";
import "./styles/App.css";

interface AppState {
    activeInstrumentId: InstrumentId;
    activeColor: string;
    isDetailsPanelOpen: boolean;
    isLoadOverlayOpen: boolean;
}

export class App extends Component<Record<string, never>, AppState> {
    private readonly instruments: ReadonlyArray<Instrument> = InstrumentCatalog.getAll();
    private readonly fileManager: PictureFileManager = new PictureFileManager();
    private readonly canvasRef: RefObject<CanvasStage | null> = createRef();

    private colorInstruments: ReadonlyArray<ColorInstrument> = InstrumentCatalog.getColorInstruments();

    private readonly DEFAULT_COLOR = "#000000";

    constructor(props: Record<string, never>) {
        super(props);
        for (let instrument of this.colorInstruments) {
            instrument.onColorChange = this.handleColorChange;
        }

        const saveTool = InstrumentCatalog.findById("save");
        if (saveTool instanceof SaveTool) saveTool.onSave = this.handleSavePicture;

        this.state = {
            activeInstrumentId: this.instruments[0].id,
            activeColor: this.DEFAULT_COLOR,
            isDetailsPanelOpen: false,
            isLoadOverlayOpen: true,
        };
    }

    private handleColorChange = (activeColor: string, source: ColorInstrument): void => {
        this.setState({ activeColor });

        const match = activeColor.match(/\d+/g);

        if (!match || match.length < 3) return;
        const [r, g, b] = match.map(Number);

        for (let instrument of this.colorInstruments) {
            if (!(instrument == source)) instrument.handleColorChange(r, g, b);
        }
    };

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

    private handleSavePicture = (format: string): void => {
        const layer = this.canvasRef.current?.getLayer();
        if (!layer) return;

        const snapshot = layer.getSnapshot();
        this.fileManager.save(snapshot, format);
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
                <CanvasStage
                    ref={this.canvasRef}
                    activeInstrument={activeInstrument}
                    activeColor={this.state.activeColor}
                />
                {this.state.isLoadOverlayOpen && <LoadPictureOverlay onLoadClick={this.handleLoadPicture} />}
            </div>
        );
    }
}
