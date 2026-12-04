import { Component, ReactNode } from "react";
import { InstrumentId } from "../modules/Instrument.ts";

interface InstrumentIconProps {
  id: InstrumentId;
}

export class InstrumentIcon extends Component<InstrumentIconProps> {
  private renderBrush(): ReactNode {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z" />
        <path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7" />
      </svg>
    );
  }

  private renderEraser(): ReactNode {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" />
        <path d="M22 21H7" />
        <path d="m5 11 9 9" />
      </svg>
    );
  }

  private renderSelection(): ReactNode {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 3a2 2 0 0 0-2 2" />
        <path d="M19 3a2 2 0 0 1 2 2" />
        <path d="M21 19a2 2 0 0 1-2 2" />
        <path d="M5 21a2 2 0 0 1-2-2" />
        <path d="M9 3h2" />
        <path d="M13 3h2" />
        <path d="M9 21h2" />
        <path d="M13 21h2" />
        <path d="M3 9v2" />
        <path d="M3 13v2" />
        <path d="M21 9v2" />
        <path d="M21 13v2" />
      </svg>
    );
  }

  private renderBucket(): ReactNode {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z" />
        <path d="m5 2 5 5" />
        <path d="M2 13h15" />
        <path d="M20 16s-2 2.2-2 3.5a2 2 0 0 0 4 0C22 18.2 20 16 20 16Z" />
      </svg>
    );
  }

  private renderShape(): ReactNode {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="10" height="10" rx="2" />
        <circle cx="15.5" cy="15.5" r="5.5" />
      </svg>
    );
  }

  private renderPipette(): ReactNode {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m2 22 1-1h3l9-9" />
        <path d="M3 21v-3l9-9" />
        <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
      </svg>
    );
  }

  private renderPalette(): ReactNode {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8Z" />
        <circle cx="13.5" cy="6.5" r="1.1" fill="#ff6b6b" stroke="none" />
        <circle cx="17.5" cy="10.5" r="1.1" fill="#ffd93d" stroke="none" />
        <circle cx="8.5" cy="7.5" r="1.1" fill="#4ecdc4" stroke="none" />
        <circle cx="6.5" cy="12.5" r="1.1" fill="#6c8cff" stroke="none" />
      </svg>
    );
  }

  public render(): ReactNode {
    const iconRenderers: Record<InstrumentId, () => ReactNode> = {
      brush: () => this.renderBrush(),
      eraser: () => this.renderEraser(),
      selection: () => this.renderSelection(),
      bucket: () => this.renderBucket(),
      shape: () => this.renderShape(),
      pipette: () => this.renderPipette(),
      palette: () => this.renderPalette(),
    };

    return (
      <span className="instrument-icon" aria-hidden="true">
        {iconRenderers[this.props.id]()}
      </span>
    );
  }
}

