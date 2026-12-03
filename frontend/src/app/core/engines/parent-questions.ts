import { PuzzleOption, PuzzleQuestion, ShapeType } from '../models';
import { ParentLevel } from '../models/parent-level';
import { newId, shuffle } from './puzzle-tools';
import { parentSequences } from './parent-sequence.generator';
import { shapeOption, shapeTypes, shapeVisual } from './shape-palette';

export const parentKinds = ['matching', 'logic_sequence', 'mental_math', 'comparison'] as const;
export type ParentKind = (typeof parentKinds)[number];
export const kindNames: Record<ParentKind, string> = {
  matching: 'Hình chung',
  logic_sequence: 'Dãy số',
  mental_math: 'Tính nhẩm',
  comparison: 'So sánh',
};
const bounds: Record<ParentLevel, number> = { 1: 20, 2: 50, 3: 100 };

type Content = Omit<PuzzleQuestion, 'id' | 'role' | 'category' | 'difficultyLevel'>;
type Variant = (random: () => number) => Content;

function numericOptions(
  answer: number,
  limit: number,
  unit: string,
  random: () => number,
): PuzzleOption[] {
  const neighbours = [-1, 1, -2, 2, -3, 3, -4, 4]
    .map((offset) => answer + offset)
    .filter((value) => value >= 0 && value <= limit);
  return shuffle([answer, ...shuffle(neighbours, random).slice(0, 3)], random).map((value) => {
    const label = String(value) + unit;
    return { id: String(value), label, ariaLabel: label };
  });
}

// Combinations avoid duplicates caused by rearranging symbols within a card.
function combinations<T>(items: T[], count: number): T[][] {
  if (count === 0) return [[]];
  return items.flatMap((item, index) =>
    combinations(items.slice(index + 1), count - 1).map((rest) => [item, ...rest]),
  );
}

function matchingVariants(level: ParentLevel): Variant[] {
  const variants: Variant[] = [];
  for (const common of shapeTypes) {
    const others = shapeTypes.filter((shape) => shape !== common);
    for (const left of combinations(others, level === 3 ? 2 : 1)) {
      const available = others.filter((shape) => !left.includes(shape));
      for (const right of combinations(available, level === 1 ? 1 : 2)) {
        variants.push((random) => {
          const group = (unique: ShapeType[]) =>
            shuffle([common, ...unique], random).map(shapeVisual);
          // Include a symbol exclusive to each card so spotting just one card cannot solve it.
          const onlyLeft = shuffle(left, random)[0];
          const onlyRight = shuffle(right, random)[0];
          const third = shuffle(
            others.filter((shape) => shape !== onlyLeft && shape !== onlyRight),
            random,
          )[0];
          const distractors = [onlyLeft, onlyRight, third];
          return {
            promptText: 'Hình nào có ở cả hai nhóm?',
            promptVisuals: [],
            visualGroups: [group(left), group(right)],
            correctOptionId: common,
            options: shuffle([common, ...distractors], random).map(shapeOption),
            pedagogicalHint: 'Hình nào ở nhóm đầu cũng xuất hiện ở nhóm bên cạnh?',
          };
        });
      }
    }
  }
  return variants;
}

function sequenceVariants(level: ParentLevel): Variant[] {
  const limit = bounds[level];
  return parentSequences(level, limit).map((terms) => (random) => {
    const answer = terms[terms.length - 1];
    return {
      promptText: level === 1 ? 'Đếm tiếp đến số nào?' : 'Số nào tiếp theo?',
      promptVisuals: [
        ...terms.slice(0, -1).map((n) => ({ kind: 'text' as const, label: String(n) })),
        { kind: 'slot', label: '?' },
      ],
      options: numericOptions(answer, limit, '', random),
      correctOptionId: String(answer),
      pedagogicalHint: 'Mỗi lần chuyển sang số kế tiếp, dãy thay đổi thế nào?',
    };
  });
}

function storyVariants(level: ParentLevel): Variant[] {
  const limit = bounds[level];
  const variants: Variant[] = [];
  function add(promptText: string, answer: number, unit: string) {
    variants.push((random) => ({
      promptText,
      promptVisuals: [],
      correctOptionId: String(answer),
      options: numericOptions(answer, limit, unit, random),
      pedagogicalHint: 'Đề cho biết mình đã có bao nhiêu và cần tìm phần nào?',
    }));
  }
  if (level === 3) {
    for (let start = 10; start <= 90; start += 10) {
      for (let added = 2; added <= 9; added++) {
        for (let used = 2; used <= 9; used++) {
          if (added !== used)
            add(
              'Có ' + start + ' quả cam, thêm ' + added + ' rồi dùng ' + used + '. Còn mấy quả?',
              start + added - used,
              ' quả',
            );
        }
      }
    }
  } else {
    for (const total of level === 1 ? [10, 20] : [30, 40, 50]) {
      for (let have = 1; have < total; have++)
        add(
          'Có ' + have + ' nghìn, thêm mấy nghìn thì đủ ' + total + ' nghìn?',
          total - have,
          ' nghìn',
        );
    }
    for (let first = 2; first < limit; first++) {
      for (let second = 2; second <= 9; second++) {
        if (first + second <= limit)
          add(
            'Có ' + first + ' quả cam, thêm ' + second + ' quả. Có tất cả mấy quả?',
            first + second,
            ' quả',
          );
        if (first > second)
          add(
            'Có ' + first + ' chiếc ghế, đã xếp ' + second + ' chiếc. Còn mấy chiếc cần xếp?',
            first - second,
            ' chiếc',
          );
      }
    }
  }
  return variants;
}

function comparisonVariants(level: ParentLevel): Variant[] {
  const variants: Variant[] = [];
  for (const gaps of [
    [0, 2, 5, 8],
    [0, 1, 4, 6],
    [0, 3, 5, 7],
    [0, 4, 6, 9],
    [0, 2, 3, 5],
  ]) {
    for (let base = 0; base + gaps[3] <= bounds[level]; base++) {
      const values = gaps.map((gap) => base + gap);
      variants.push((random) => {
        const transform = shuffle(values, random).slice(0, level - 1);
        const options = shuffle(values, random).map((value) => {
          let label = String(value);
          if (transform.includes(value)) {
            const offset = 1 + Math.floor(random() * 5);
            label =
              value >= offset ? value - offset + ' + ' + offset : value + offset + ' − ' + offset;
          }
          return {
            id: String(value),
            label,
            ariaLabel: label.replace('+', 'cộng').replace('−', 'trừ'),
          };
        });
        return {
          promptText: level === 1 ? 'Số nào lớn nhất?' : 'Giá trị nào lớn nhất?',
          promptVisuals: [],
          options,
          correctOptionId: String(values[3]),
          pedagogicalHint: 'Con số nào lớn hơn tất cả các giá trị còn lại?',
        };
      });
    }
  }
  return variants;
}

const builders: Record<ParentKind, (level: ParentLevel) => Variant[]> = {
  matching: matchingVariants,
  logic_sequence: sequenceVariants,
  mental_math: storyVariants,
  comparison: comparisonVariants,
};

// Deal finite shuffled pools. Refill only after all distinct templates in that pool have been used.
export class ParentQuestionDeck {
  private readonly pools = new Map<string, Variant[]>();
  private queue: ParentKind[] = [];
  private previous?: ParentKind;
  constructor(private readonly random = Math.random) {}

  reset(opening: boolean): void {
    this.queue = opening
      ? [
          'matching',
          'logic_sequence',
          ...shuffle(['mental_math', 'comparison'] as const, this.random),
        ]
      : [];
    this.previous = undefined;
    this.pools.clear();
  }

  draw(kind: ParentKind, level: ParentLevel): PuzzleQuestion {
    const key = kind + level;
    let pool = this.pools.get(key);
    if (!pool?.length) {
      pool = shuffle(builders[kind](level), this.random);
      this.pools.set(key, pool);
    }
    return {
      id: newId(),
      role: 'parent',
      category: kind,
      difficultyLevel: level,
      ...pool.pop()!(this.random),
    };
  }

  next(level: ParentLevel): PuzzleQuestion {
    if (!this.queue.length) this.queue = shuffle(parentKinds, this.random);
    if (this.queue.length > 1 && this.queue[0] === this.previous)
      [this.queue[0], this.queue[1]] = [this.queue[1], this.queue[0]];
    let kind = this.queue.shift()!;
    // Repeated swaps may exhaust an easy sequence pool even within one timed race.
    if (kind === this.previous || this.pools.get(kind + level)?.length === 0) {
      const available = parentKinds.filter(
        (candidate) =>
          candidate !== this.previous && this.pools.get(candidate + level)?.length !== 0,
      );
      if (available.length) kind = shuffle(available, this.random)[0];
    }
    this.previous = kind;
    return this.draw(kind, level);
  }
}
