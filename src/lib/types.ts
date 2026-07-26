export type LayoutType = 'columns' | 'rows' | 'grid';

export type ColumnAlign = 'stretch' | 'center' | 'left' | 'right';
export type RowAlign = 'stretch' | 'top' | 'center' | 'bottom';
export type GridStyle = 'line' | 'dot';

export type LayoutPreset =
  | 'figma-desktop'
  | 'figma-container'
  | 'bootstrap'
  | 'material'
  | 'mobile'
  | 'grid-8px'
  | 'grid-4px';

export interface ColumnConfig {
  count?: number;
  align?: ColumnAlign;
  width?: number | string;
  margin?: number | string;
  gutter?: number | string;
  color?: string;
  opacity?: number;
}

export interface RowConfig {
  count?: number;
  align?: RowAlign;
  height?: number | string;
  margin?: number | string;
  gutter?: number | string;
  color?: string;
  opacity?: number;
}

export interface GridConfig {
  size?: number;
  style?: GridStyle;
  color?: string;
  opacity?: number;
}

export interface LayoutGuideProps {
  /** Mode: 'columns' | 'rows' | 'grid'. Default: 'columns' */
  type?: LayoutType;
  /** Industry Standard Preset: 'figma-desktop' | 'figma-container' | 'bootstrap' | 'material' | 'mobile' | 'grid-8px' | 'grid-4px' */
  preset?: LayoutPreset;
  /** Fixed to full viewport screen (true) or absolute bounded inside parent section (false). Default: true */
  fixed?: boolean;
  /** Number of columns or rows */
  count?: number;
  /** Gutter (gap between columns/rows). e.g. 16, "16px", "1rem" */
  gutter?: number | string;
  /** Outer margin. e.g. 24, "24px", "2rem" */
  margin?: number | string;
  /** Column width, Row height, or Grid square size */
  size?: number | string;
  /** Alignment: 'stretch' | 'center' | 'left' | 'right' | 'top' | 'bottom' */
  align?: ColumnAlign | RowAlign;
  /** Guide fill color (Hex, RGB, RGBA). Default: sky light blue #38bdf8 */
  color?: string;
  /** Opacity override (0 to 1). Default: 0.25 (20-30%) */
  opacity?: number;
  /** Enable or disable rendering (default: true). Set to process.env.NODE_ENV === 'development' if desired */
  enabled?: boolean;
}
