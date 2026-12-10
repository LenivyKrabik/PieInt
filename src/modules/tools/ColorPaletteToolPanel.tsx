import { ChangeEvent, Component, ReactNode } from "react";

export interface ColorPaletteToolPanelProps {
  r: number;
  g: number;
  b: number;
  onColorChange: (r: number, g: number, b: number) => void;
}

interface ColorPaletteToolPanelState {
  r: number;
  g: number;
  b: number;
  h: number;
  s: number;
  v: number;
}

export class ColorPaletteToolPanel extends Component<
  ColorPaletteToolPanelProps,
  ColorPaletteToolPanelState
> {
  constructor(props: ColorPaletteToolPanelProps) {
    super(props);
    const hsv = ColorPaletteToolPanel.rgbToHsv(props.r, props.g, props.b);
    this.state = {
      r: props.r,
      g: props.g,
      b: props.b,
      h: hsv.h,
      s: hsv.s,
      v: hsv.v,
    };
  }

  // Pure math magic stolen from stack overflow
  private static rgbToHsv(
    r: number,
    g: number,
    b: number,
  ): { h: number; s: number; v: number } {
    r = r / 255;
    g = g / 255;
    b = b / 255;
    let v = Math.max(r, g, b);
    let c = v - Math.min(r, g, b);
    let h =
      c && (v == r ? (g - b) / c : v == g ? 2 + (b - r) / c : 4 + (r - g) / c);
    return { h: 60 * (h < 0 ? h + 6 : h), s: (v && c / v) * 100, v: v * 100 };
  }

  private static hsvToRgb(
    h: number,
    s: number,
    v: number,
  ): { r: number; g: number; b: number } {
    s = s / 100;
    v = v / 100;

    let f = (n: number, k = (n + h / 60) % 6) =>
      v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
    return {
      r: Math.round(f(5) * 255),
      g: Math.round(f(3) * 255),
      b: Math.round(f(1) * 255),
    };
  }

  private updateFromRgb(r: number, g: number, b: number): void {
    const hsv = ColorPaletteToolPanel.rgbToHsv(r, g, b);
    this.props.onColorChange(r, g, b);
    this.setState({ r, g, b, h: hsv.h, s: hsv.s, v: hsv.v });
  }

  private updateFromHsv(h: number, s: number, v: number): void {
    const rgb = ColorPaletteToolPanel.hsvToRgb(h, s, v);
    this.props.onColorChange(rgb.r, rgb.g, rgb.b);
    this.setState({ r: rgb.r, g: rgb.g, b: rgb.b, h, s, v });
  }

  private handleRedChange = (e: ChangeEvent<HTMLInputElement>): void => {
    this.updateFromRgb(Number(e.target.value), this.state.g, this.state.b);
  };

  private handleGreenChange = (e: ChangeEvent<HTMLInputElement>): void => {
    this.updateFromRgb(this.state.r, Number(e.target.value), this.state.b);
  };

  private handleBlueChange = (e: ChangeEvent<HTMLInputElement>): void => {
    this.updateFromRgb(this.state.r, this.state.g, Number(e.target.value));
  };

  private handleHueChange = (e: ChangeEvent<HTMLInputElement>): void => {
    this.updateFromHsv(Number(e.target.value), this.state.s, this.state.v);
  };

  private handleSaturationChange = (e: ChangeEvent<HTMLInputElement>): void => {
    this.updateFromHsv(this.state.h, Number(e.target.value), this.state.v);
  };

  private handleValueChange = (e: ChangeEvent<HTMLInputElement>): void => {
    this.updateFromHsv(this.state.h, this.state.s, Number(e.target.value));
  };

  public render(): ReactNode {
    const previewColor = `rgb(${this.state.r}, ${this.state.g}, ${this.state.b})`;

    return (
      <>
        <div style={{ padding: 12 }}>
          <div
            className="show-color"
            style={{ backgroundColor: previewColor }}
          />
        </div>

        <label htmlFor="red">Red</label>
        <input
          id="red"
          type="range"
          min="0"
          max="255"
          value={this.state.r}
          onChange={this.handleRedChange}
        />
        <label htmlFor="green">Green</label>
        <input
          id="green"
          type="range"
          min="0"
          max="255"
          value={this.state.g}
          onChange={this.handleGreenChange}
        />
        <label htmlFor="blue">Blue</label>
        <input
          id="blue"
          type="range"
          min="0"
          max="255"
          value={this.state.b}
          onChange={this.handleBlueChange}
        />

        <div style={{ height: 16 }} />

        <label htmlFor="hue">Hue</label>
        <input
          id="hue"
          type="range"
          min="0"
          max="360"
          value={this.state.h}
          onChange={this.handleHueChange}
        />
        <label htmlFor="saturation">Saturation</label>
        <input
          id="saturation"
          type="range"
          min="0"
          max="100"
          value={this.state.s}
          onChange={this.handleSaturationChange}
        />
        <label htmlFor="value">Value</label>
        <input
          id="value"
          type="range"
          min="0"
          max="100"
          value={this.state.v}
          onChange={this.handleValueChange}
        />
      </>
    );
  }
}
