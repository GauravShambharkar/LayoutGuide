import React from 'react';
import { LayoutGuideProps, ColumnAlign, RowAlign } from '../types';
import { PRESETS } from '../presets';
import { ColumnGuide } from './ColumnGuide';
import { RowGuide } from './RowGuide';
import { GridGuide } from './GridGuide';

export const LayoutGuide: React.FC<LayoutGuideProps> = ({
  type,
  preset,
  fixed = true,
  count,
  gutter,
  margin,
  size,
  align,
  color,
  opacity = 0.25,
  enabled = true,
}) => {
  if (!enabled) {
    return null;
  }

  // Resolve preset values if preset is specified
  const presetConfig = preset ? PRESETS[preset] : undefined;

  const activeType = type || presetConfig?.type || 'columns';
  const activeCount = count ?? presetConfig?.count ?? (activeType === 'columns' ? 12 : 6);
  const activeMargin = margin ?? presetConfig?.margin ?? 24;
  const activeGutter = gutter ?? presetConfig?.gutter ?? 16;
  const activeSize = size ?? presetConfig?.size;
  const activeAlign = align ?? presetConfig?.align ?? 'stretch';
  const activeColor = color ?? presetConfig?.color ?? 'rgba(56, 189, 248, 0.25)';
  const activeOpacity = opacity ?? presetConfig?.opacity ?? 0.25;

  const containerStyle: React.CSSProperties = {
    position: fixed ? 'fixed' : 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: fixed ? 9999 : 10,
    overflow: 'hidden',
  };

  return (
    <div style={containerStyle}>
      {activeType === 'columns' && (
        <ColumnGuide
          count={activeCount}
          margin={activeMargin}
          gutter={activeGutter}
          width={activeSize}
          align={activeAlign as ColumnAlign}
          color={activeColor}
          opacity={activeOpacity}
        />
      )}

      {activeType === 'rows' && (
        <RowGuide
          count={activeCount}
          margin={activeMargin}
          gutter={activeGutter}
          height={activeSize}
          align={activeAlign as RowAlign}
          color={activeColor}
          opacity={activeOpacity}
        />
      )}

      {activeType === 'grid' && (
        <GridGuide
          size={typeof activeSize === 'number' ? activeSize : activeSize ? parseInt(String(activeSize), 10) : 10}
          style={presetConfig?.gridStyle || 'line'}
          color={activeColor}
          opacity={activeOpacity}
        />
      )}
    </div>
  );
};
