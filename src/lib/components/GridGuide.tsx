import React, { useId } from 'react';
import { GridConfig } from '../types';
import { resolveColor } from '../utils/styleUtils';

export const GridGuide: React.FC<GridConfig> = ({
  size = 10,
  style = 'line',
  color,
  opacity = 0.25,
}) => {
  const patternId = useId().replace(/:/g, '_');
  const strokeColor = resolveColor(color, opacity);

  if (style === 'dot') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
        }}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={`grid_dot_${patternId}`}
              width={size}
              height={size}
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx={size / 2}
                cy={size / 2}
                r={Math.max(1, size / 8)}
                fill={strokeColor}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid_dot_${patternId})`} />
        </svg>
      </div>
    );
  }

  // Square line grid
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={`grid_line_${patternId}`}
            width={size}
            height={size}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${size} 0 L 0 0 0 ${size}`}
              fill="none"
              stroke={strokeColor}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid_line_${patternId})`} />
      </svg>
    </div>
  );
};
