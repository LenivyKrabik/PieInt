import { Component, ReactNode } from "react";

interface LoadPictureOverlayProps {
  onLoadClick: () => void;
}

export class LoadPictureOverlay extends Component<LoadPictureOverlayProps> {
  public render(): ReactNode {
    return (
      <div className="load-overlay" role="dialog" aria-modal="true" aria-label="Load picture">
        <div className="load-overlay-card">
          <p className="load-overlay-text">Load a picture to start editing</p>
          <button
            type="button"
            className="load-overlay-button"
            onClick={this.props.onLoadClick}
          >
            Load picture
          </button>
        </div>
      </div>
    );
  }
}

