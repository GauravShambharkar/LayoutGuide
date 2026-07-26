import React from 'react';

type LayoutType = 'columns' | 'rows' | 'grid';
type ColumnAlign = 'stretch' | 'center' | 'left' | 'right';
type RowAlign = 'stretch' | 'top' | 'center' | 'bottom';
type GridStyle = 'line' | 'dot';
type LayoutPreset = 'figma-desktop' | 'figma-container' | 'bootstrap' | 'material' | 'mobile' | 'grid-8px' | 'grid-4px';
interface ColumnConfig {
    count?: number;
    align?: ColumnAlign;
    width?: number | string;
    margin?: number | string;
    gutter?: number | string;
    color?: string;
    opacity?: number;
}
interface RowConfig {
    count?: number;
    align?: RowAlign;
    height?: number | string;
    margin?: number | string;
    gutter?: number | string;
    color?: string;
    opacity?: number;
}
interface GridConfig {
    size?: number;
    style?: GridStyle;
    color?: string;
    opacity?: number;
}
interface LayoutGuideProps {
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

declare const LayoutGuide: React.FC<LayoutGuideProps>;

declare const ColumnGuide: React.FC<ColumnConfig>;

declare const RowGuide: React.FC<RowConfig>;

declare const GridGuide: React.FC<GridConfig>;

interface PresetConfig {
    type: LayoutType;
    count?: number;
    margin?: number | string;
    gutter?: number | string;
    size?: number | string;
    align?: ColumnAlign | RowAlign;
    gridStyle?: GridStyle;
    color?: string;
    opacity?: number;
}
declare const PRESETS: Record<LayoutPreset, PresetConfig>;

/**
 * Helper to process color strings and apply targeted opacity.
 * Default color is Figma sky light blue: rgba(56, 189, 248, 0.25)
 */
declare function resolveColor(colorStr?: string, opacity?: number): string;
/**
 * Format CSS dimension values (e.g. 16 -> '16px', '2rem' -> '2rem')
 */
declare function formatPx(val?: number | string, fallback?: string): string;

export { type ColumnAlign, type ColumnConfig, ColumnGuide, type GridConfig, GridGuide, type GridStyle, LayoutGuide, type LayoutGuideProps, type LayoutPreset, type LayoutType, PRESETS, type RowAlign, type RowConfig, RowGuide, formatPx, resolveColor };
