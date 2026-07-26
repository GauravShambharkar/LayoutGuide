/**
 * Helper to process color strings and apply targeted opacity.
 * Default color is Figma sky light blue: rgba(56, 189, 248, 0.25)
 */
export function resolveColor(colorStr?: string, opacity: number = 0.25): string {
  if (!colorStr) {
    return `rgba(56, 189, 248, ${opacity})`;
  }

  const trimmed = colorStr.trim();

  // If already rgba or hsla format, we can return or adjust opacity
  if (trimmed.startsWith('rgba') || trimmed.startsWith('hsla')) {
    return trimmed;
  }

  // Handle Hex formats (#rgb, #rrggbb, #rrggbbaa)
  if (trimmed.startsWith('#')) {
    const hex = trimmed.substring(1);
    if (hex.length === 3) {
      const r = parseInt(hex[0] + hex[0], 16);
      const g = parseInt(hex[1] + hex[1], 16);
      const b = parseInt(hex[2] + hex[2], 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }
    if (hex.length === 6) {
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }
    if (hex.length === 8) {
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      const a = parseInt(hex.substring(6, 8), 16) / 255;
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }
  }

  // Handle rgb format
  if (trimmed.startsWith('rgb(')) {
    const rgbValues = trimmed.replace('rgb(', '').replace(')', '').split(',');
    if (rgbValues.length === 3) {
      return `rgba(${rgbValues[0].trim()}, ${rgbValues[1].trim()}, ${rgbValues[2].trim()}, ${opacity})`;
    }
  }

  // Fallback default
  return `rgba(56, 189, 248, ${opacity})`;
}

/**
 * Format CSS dimension values (e.g. 16 -> '16px', '2rem' -> '2rem')
 */
export function formatPx(val?: number | string, fallback: string = '0px'): string {
  if (val === undefined || val === null) return fallback;
  if (typeof val === 'number') return `${val}px`;
  return val;
}
