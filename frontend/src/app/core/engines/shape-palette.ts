import { PuzzleVisualItem, ShapeType, VisualColor } from '../models';

const shapes: Record<ShapeType, [VisualColor, string]> = {
  circle: ['blue', 'Hình tròn'],
  square: ['yellow', 'Hình vuông'],
  triangle: ['green', 'Hình tam giác'],
  star: ['orange', 'Ngôi sao'],
  diamond: ['pink', 'Hình thoi'],
  hexagon: ['purple', 'Hình lục giác'],
};
export const shapeTypes = Object.keys(shapes) as ShapeType[];

export function shapeVisual(shape: ShapeType): PuzzleVisualItem {
  return { kind: 'shape', shape, color: shapes[shape][0], label: shapes[shape][1], size: 'sm' };
}
export function shapeOption(shape: ShapeType) {
  return { id: shape, visuals: [shapeVisual(shape)], ariaLabel: shapes[shape][1] };
}
