import { Component, ReactNode } from "react";
import { Instrument, InstrumentId } from "../modules/Instrument.ts";
import { InstrumentIcon } from "./InstrumentIcon.tsx";

interface ToolButtonProps {
  instrument: Instrument;
  isActive: boolean;
  onSelect: (id: InstrumentId) => void;
}

export class ToolButton extends Component<ToolButtonProps> {
  private handleClick = (): void => {
    this.props.onSelect(this.props.instrument.id);
  };

  public render(): ReactNode {
    const { instrument, isActive } = this.props;
    const className = isActive ? "tool-button is-active" : "tool-button";

    return (
      <button
        type="button"
        className={className}
        onClick={this.handleClick}
        aria-label={instrument.label}
        aria-pressed={isActive}
        data-tooltip={instrument.label}
      >
        <InstrumentIcon id={instrument.id} />
      </button>
    );
  }
}

