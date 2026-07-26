import React from 'react';
import { RowConfig } from '../types';
import { resolveColor, formatPx } from '../utils/styleUtils';

export const RowGuide: React.FC<RowConfig> = ({
  count = 6,
  align = 'stretch',
  height = 60,
  margin = 24,
  gutter = 16,
  color,
  opacity = 0.25,
}) => {
  const fillColor = resolveColor(color, opacity);
  const borderColor = resolveColor(color, Math.min(1, opacity * 1.6));

  const marginPx = formatPx(margin, '24px');
  const gutterPx = formatPx(gutter, '16px');
  const heightPx = formatPx(height, '60px');

  if (align === 'stretch') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          paddingTop: marginPx,
          paddingBottom: marginPx,
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          width: '100%',
          height: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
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
                width: '100%',
                backgroundColor: fillColor,
                borderTop: `1px solid ${borderColor}`,
                borderBottom: `1px solid ${borderColor}`,
                boxSizing: 'border-box',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Fixed height rows (top, center, bottom)
  const justifyContent =
    align === 'center' ? 'center' : align === 'bottom' ? 'flex-end' : 'flex-start';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        paddingTop: align === 'top' ? marginPx : 0,
        paddingBottom: align === 'bottom' ? marginPx : 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent,
        boxSizing: 'border-box',
        width: '100%',
        height: '100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          gap: gutterPx,
        }}
      >
        {Array.from({ length: Math.max(1, count) }).map((_, idx) => (
          <div
            key={idx}
            style={{
              height: heightPx,
              width: '100%',
              backgroundColor: fillColor,
              borderTop: `1px solid ${borderColor}`,
              borderBottom: `1px solid ${borderColor}`,
              boxSizing: 'border-box',
            }}
          />
        ))}
      </div>
    </div>
  );
};
