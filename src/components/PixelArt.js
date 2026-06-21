import React, { useMemo } from 'react';
import Svg, { Rect, G } from 'react-native-svg';

/**
 * Renders a pixel art sprite from a string array + color palette.
 * Each character in art rows maps to a color in palette.
 * null/undefined palette entries are transparent (skipped).
 */
export function PixelArt({ art, palette, pixelSize = 4, style, offsetX = 0, offsetY = 0 }) {
  const { rects, width, height } = useMemo(() => {
    const rects = [];
    art.forEach((row, rowIdx) => {
      for (let colIdx = 0; colIdx < row.length; colIdx++) {
        const char = row[colIdx];
        const color = palette[char];
        if (!color) continue;
        rects.push({ x: colIdx, y: rowIdx, color, key: `${rowIdx}-${colIdx}` });
      }
    });
    const w = art[0] ? art[0].length * pixelSize : 0;
    const h = art.length * pixelSize;
    return { rects, width: w, height: h };
  }, [art, palette, pixelSize]);

  return (
    <Svg
      width={width}
      height={height}
      style={style}
      viewBox={`0 0 ${width} ${height}`}
    >
      <G x={offsetX} y={offsetY}>
        {rects.map(({ x, y, color, key }) => (
          <Rect
            key={key}
            x={x * pixelSize}
            y={y * pixelSize}
            width={pixelSize}
            height={pixelSize}
            fill={color}
          />
        ))}
      </G>
    </Svg>
  );
}

/**
 * Inline pixel art inside a larger SVG.
 * Returns a <G> element, not a standalone SVG.
 */
export function PixelArtGroup({ art, palette, pixelSize = 4, x = 0, y = 0 }) {
  const rects = useMemo(() => {
    const r = [];
    art.forEach((row, rowIdx) => {
      for (let colIdx = 0; colIdx < row.length; colIdx++) {
        const char = row[colIdx];
        const color = palette[char];
        if (!color) continue;
        r.push({ px: colIdx, py: rowIdx, color, key: `${rowIdx}-${colIdx}` });
      }
    });
    return r;
  }, [art, palette, pixelSize]);

  return (
    <G x={x} y={y}>
      {rects.map(({ px, py, color, key }) => (
        <Rect
          key={key}
          x={px * pixelSize}
          y={py * pixelSize}
          width={pixelSize}
          height={pixelSize}
          fill={color}
        />
      ))}
    </G>
  );
}
