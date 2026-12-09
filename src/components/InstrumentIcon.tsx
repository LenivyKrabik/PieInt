import { Component, ReactNode } from "react";
import { InstrumentId } from "../modules/Instrument.tsx";

interface InstrumentIconProps {
  id: InstrumentId;
}

export class InstrumentIcon extends Component<InstrumentIconProps> {
  public render(): ReactNode {
    return (
      <span className="instrument-icon" aria-hidden="true">
        <img src={`/icons/${this.props.id}.png`} alt="" />
      </span>
    );
  }
}
