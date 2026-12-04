import { Component, ReactNode } from "react";
import { Instrument } from "../modules/Instrument.ts";

interface ToolDetailsPanelProps {
  instrument: Instrument | undefined;
}

export class ToolDetailsPanel extends Component<ToolDetailsPanelProps> {
  public render(): ReactNode {
    const { instrument } = this.props;

    if (!instrument) return null;

    return (
      <aside
        className="tool-details-panel"
        aria-label={`${instrument.label} details`}
      >
        {instrument.hasDetailsPanel && instrument.renderSidePanel()}
      </aside>
    );
  }
}

