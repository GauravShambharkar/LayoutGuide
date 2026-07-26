import { LayoutPreset, LayoutType, ColumnAlign, RowAlign, GridStyle } from './types';

export interface PresetConfig {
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

export const PRESETS: Record<LayoutPreset, PresetConfig> = {
  'figma-desktop': {
    type: 'columns',
    count: 12,
    margin: '80px',
    gutter: '32px',
    align: 'stretch',
    color: 'rgba(56, 189, 248, 0.25)',
  },
  'figma-container': {
    type: 'columns',
    count: 12,
    size: '70px',
    gutter: '24px',
    align: 'center',
    color: 'rgba(56, 189, 248, 0.25)',
  },
  bootstrap: {
    type: 'columns',
    count: 12,
    margin: '12px',
    gutter: '24px',
    align: 'stretch',
    color: 'rgba(56, 189, 248, 0.25)',
  },
  material: {
    type: 'columns',
    count: 12,
    margin: '24px',
    gutter: '24px',
    align: 'stretch',
    color: 'rgba(56, 189, 248, 0.25)',
  },
  mobile: {
    type: 'columns',
    count: 4,
    margin: '16px',
    gutter: '12px',
    align: 'stretch',
    color: 'rgba(56, 189, 248, 0.25)',
  },
  'grid-8px': {
    type: 'grid',
    size: 8,
    gridStyle: 'line',
    color: 'rgba(56, 189, 248, 0.25)',
  },
  'grid-4px': {
    type: 'grid',
    size: 4,
    gridStyle: 'line',
    color: 'rgba(56, 189, 248, 0.25)',
  },
};
