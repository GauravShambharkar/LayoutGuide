import React from 'react';
import { ColumnConfig } from '../types';
import { resolveColor, formatPx } from '../utils/styleUtils';

export const ColumnGuide: React.FC<ColumnConfig> = ({
  count = 12,
  align = 'stretch',
  width,
  margin = 24,
  gutter = 16,
  color,
  opacity = 0.25,
}) => {
  const fillColor = resolveColor(color, opacity);
  const borderColor = resolveColor(color, Math.min(1, opacity * 1.6));

  const marginPx = formatPx(margin, '24px');
  const gutterPx = formatPx(gutter, '16px');
  const widthPx = formatPx(width, '60px');

  if (align === 'stretch') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          paddingLeft: marginPx,
          paddingRight: marginPx,
          display: 'flex',
          boxSizing: 'border-box',
          width: '100%',
          height: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: '100%',
            height: '100%',
            gap: gutterPx,
          }}
        >
          {Array.from({ length: Math.max(1, count) }).map((_, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                height: '100%',
                backgroundColor: fillColor,
                borderLeft: `1px solid ${borderColor}`,
                borderRight: `1px solid ${borderColor}`,
                boxSizing: 'border-box',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Fixed width columns (center, left, right)
  const justifyContent =
    align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        paddingLeft: align === 'left' ? marginPx : 0,
        paddingRight: align === 'right' ? marginPx : 0,
        display: 'flex',
        justifyContent,
        boxSizing: 'border-box',
        width: '100%',
        height: '100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          height: '100%',
          gap: gutterPx,
        }}
      >
        {Array.from({ length: Math.max(1, count) }).map((_, idx) => (
          <div
            key={idx}
            style={{
              width: widthPx,
              height: '100%',
              backgroundColor: fillColor,
              borderLeft: `1px solid ${borderColor}`,
              borderRight: `1px solid ${borderColor}`,
              boxSizing: 'border-box',
            }}
          />
        ))}
      </div>
    </div>
  );
};
