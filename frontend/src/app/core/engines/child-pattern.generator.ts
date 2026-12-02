import { PuzzleQuestion, PuzzleVisualItem, ShapeType, VisualColor } from '../models';
import { IPuzzleGenerator } from './puzzle-generator.interface';
import { newId, shuffle } from './puzzle-tools';

const shapes: Record<ShapeType, [VisualColor, string]> = {
  circle: ['blue', 'Hình tròn'],
  square: ['yellow', 'Hình vuông'],
  triangle: ['green', 'Hình tam giác'],
  star: ['orange', 'Ngôi sao'],
  diamond: ['pink', 'Hình thoi'],
  hexagon: ['purple', 'Hình lục giác'],
};

const patternLevels: ReadonlyArray<{ indices: number[]; slot: number; hint: string }> = [
  {
    indices: [0, 1, 0, 1, 0],
    slot: 4,
    hint: 'Con thử đọc tên từng hình với bố mẹ nhé. Hai hình nào cứ lặp lại?',
  },
  {
    indices: [0, 0, 1, 0, 0, 1, 0, 0, 1],
    slot: 8,
    hint: 'Mình nhìn ba hình đầu nhé. Con tìm được nhóm nào giống thế ở phía sau?',
  },
  {
    indices: [0, 1, 2, 0, 1, 2, 0, 1, 2],
    slot: 4,
    hint: 'Con thử so vị trí ở giữa của nhóm đầu và nhóm cuối. Con nhận ra điều gì?',
  },
];

const shapeTypes = Object.keys(shapes) as ShapeType[];

function visual(shape: ShapeType): PuzzleVisualItem {
  return { kind: 'shape', shape, color: shapes[shape][0], label: shapes[shape][1], size: 'sm' };
}

function sequence(level: number, palette: ShapeType[]): PuzzleVisualItem[] {
  const pattern = patternLevels[level - 1];
  return pattern.indices.map((index, position) =>
    position === pattern.slot ? { kind: 'slot', label: '?', size: 'sm' } : visual(palette[index]),
  );
}

export function examplePattern(level: number): PuzzleVisualItem[] {
  return sequence(level, ['circle', 'triangle', 'square']);
}

export class ChildPatternGenerator implements IPuzzleGenerator {
  readonly id = 'child-pattern';
  readonly name = 'Tìm hình còn thiếu';
  readonly supportedRole = 'child';
  readonly category = 'pattern';
  private previousFirst?: ShapeType;

  constructor(private readonly random = Math.random) {}

  generate(level = 1): PuzzleQuestion {
    const palette = shuffle(shapeTypes, this.random);
    if (palette[0] === this.previousFirst) [palette[0], palette[1]] = [palette[1], palette[0]];
    this.previousFirst = palette[0];
    const pattern = patternLevels[level - 1];
    const correctShape = palette[pattern.indices[pattern.slot]];
    return {
      id: newId(),
      role: 'child',
      category: 'pattern',
      difficultyLevel: level,
      promptText: 'Hình nào còn thiếu?',
      promptVisuals: sequence(level, palette),
      options: shuffle(palette.slice(0, 4), this.random).map((shape) => ({
        id: shape,
        visuals: [visual(shape)],
        ariaLabel: shapes[shape][1],
      })),
      correctOptionId: correctShape,
      pedagogicalHint: pattern.hint,
    };
  }
}
