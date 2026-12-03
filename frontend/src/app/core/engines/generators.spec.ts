import { ChildPatternGenerator } from './child-pattern.generator';
import { ParentQuestionDeck, parentKinds } from './parent-questions';
import { parentLevels } from '../models/parent-level';
import { PuzzleQuestion } from '../models';

function seededRandom(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

describe('Các quy luật sinh đề', () => {
  for (const level of [1, 2, 3]) {
    it('gives one visual answer for 1,000 reproducible puzzles at level ' + level, () => {
      const engine = new ChildPatternGenerator(seededRandom(level));
      let previous = '';
      for (let index = 0; index < 1000; index++) {
        const question = engine.generate(level);
        const sequence = question.promptVisuals;
        const slot = sequence.findIndex((item) => item.kind === 'slot');
        expect(slot).toBe([4, 8, 4][level - 1]);
        const period = level === 1 ? 2 : 3;
        const expected = sequence[slot - period].shape;
        for (let pos = period; pos < sequence.length; pos++) {
          if (pos !== slot && pos - period !== slot)
            expect(sequence[pos].shape).toBe(sequence[pos - period].shape);
        }
        const options = question.options.map((option) => option.visuals![0].shape);
        expect(new Set(options).size).toBe(4);
        expect(
          question.options.find((option) => option.id === question.correctOptionId)?.visuals![0]
            .shape,
        ).toBe(expected);
        expect(question.pedagogicalHint).toContain('?');
        const key = JSON.stringify(sequence);
        expect(key).not.toBe(previous);
        previous = key;
      }
    });
  }
});

function expression(label: string): number {
  const [left, op, right] = label.split(' ');
  if (!op) return Number(left);
  return op === '+' ? Number(left) + Number(right) : Number(left) - Number(right);
}

function solve(question: PuzzleQuestion): string {
  if (question.category === 'matching') {
    const groups = question.visualGroups!.map((group) => group.map((item) => item.shape!));
    expect(groups.map((group) => group.length)).toEqual(
      question.difficultyLevel === 1 ? [2, 2] : question.difficultyLevel === 2 ? [2, 3] : [3, 3],
    );
    const common = groups[0].filter((shape) => groups[1].includes(shape));
    expect(common.length).toBe(1);
    const choices = question.options.map((option) => option.visuals![0].shape);
    for (const group of groups)
      expect(group.some((shape) => shape !== common[0] && choices.includes(shape))).toBe(true);
    expect(question.options.map((option) => option.visuals![0].shape)).toContain(common[0]);
    return common[0];
  }
  if (question.category === 'comparison') {
    const values = question.options.map((option) => expression(option.label!));
    expect(new Set(values).size).toBe(4);
    expect(question.options.filter((option) => option.label!.includes(' ')).length).toBe(
      question.difficultyLevel - 1,
    );
    return question.options[values.indexOf(Math.max(...values))].id;
  }
  if (question.category === 'logic_sequence') {
    const numbers = question.promptVisuals.slice(0, -1).map((item) => Number(item.label));
    const diffs = numbers.slice(1).map((n, i) => n - numbers[i]);
    const period = question.difficultyLevel === 3 ? 2 : 1;
    expect(numbers.length).toBe(period === 2 ? 5 : 4);
    if (period === 2) expect(diffs[0]).not.toBe(diffs[1]);
    for (let i = period; i < diffs.length; i++) expect(diffs[i]).toBe(diffs[i - period]);
    if (question.difficultyLevel === 1) expect([1, 2, 5]).toContain(diffs[0]);
    return String(numbers[numbers.length - 1] + diffs[diffs.length % period]);
  }
  const [a, b, c] = question.promptText.match(/\d+/g)!.map(Number);
  if (question.promptText.includes('nghìn')) return String(b - a);
  if (question.promptText.includes('chiếc ghế')) return String(a - b);
  return String(a + b - (c ?? 0));
}

describe('Bộ câu hỏi phụ huynh', () => {
  for (const level of parentLevels) {
    for (const [index, kind] of parentKinds.entries()) {
      it('validates 1,000 ' + kind + ' questions at level ' + level, () => {
        const deck = new ParentQuestionDeck(seededRandom(level * 16 + index));
        const positions = new Set<number>();
        for (let i = 0; i < 1000; i++) {
          const q = deck.draw(kind, level);
          expect(q.role).toBe('parent');
          expect(q.category).toBe(kind);
          expect(q.difficultyLevel).toBe(level);
          expect(q.options.length).toBe(4);
          expect(new Set(q.options.map((o) => o.ariaLabel)).size).toBe(4);
          expect(new Set(q.options.map((o) => o.id)).size).toBe(4);
          const solved = solve(q);
          expect(q.correctOptionId).toBe(solved);
          const pos = q.options.findIndex((o) => o.id === solved);
          expect(pos).toBeGreaterThanOrEqual(0);
          positions.add(pos);
          if (kind !== 'matching') {
            const limit = [20, 50, 100][level - 1];
            for (const option of q.options) {
              const displayed =
                kind === 'comparison'
                  ? expression(option.label!)
                  : Number.parseInt(option.label!, 10);
              expect(displayed).toBe(Number(option.id));
              expect(displayed >= 0 && displayed <= limit).toBe(true);
            }
          }
        }
        expect(positions.size).toBe(4);
      });
    }
  }
  it('starts with matching and counting, balances ten turns, and avoids repeated questions', () => {
    const deck = new ParentQuestionDeck(seededRandom(12));
    for (let round = 0; round < 20; round++) {
      deck.reset(round === 0);
      const prompts = Array.from({ length: 10 }, () => deck.next(1));
      const kinds = prompts.map((q) => q.category);
      if (!round) expect(kinds.slice(0, 2)).toEqual(['matching', 'logic_sequence']);
      expect(kinds.slice(1).every((kind, i) => kind !== kinds[i])).toBe(true);
      for (const kind of parentKinds)
        expect([2, 3]).toContain(kinds.filter((k) => k === kind).length);
      const keys = prompts.map((q) =>
        JSON.stringify([
          q.promptText,
          q.promptVisuals,
          q.visualGroups,
          q.options.map((o) => o.id).sort(),
        ]),
      );
      expect(new Set(keys).size).toBe(10);
    }
  });
});
