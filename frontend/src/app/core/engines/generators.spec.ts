import { ChildPatternGenerator } from './child-pattern.generator';
import { ParentSequenceGenerator } from './parent-sequence.generator';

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
  it('recovers the correct numeric answer from each of 1,000 adult sequences', () => {
    const engine = new ParentSequenceGenerator(seededRandom(18));
    for (let index = 0; index < 1000; index++) {
      const question = engine.generate();
      const [a, b, c, d] = question.promptVisuals.map((item) => Number(item.label));
      const factor = (c - b) / (b - a);
      const extra = b - a * factor;
      expect(c * factor + extra).toBe(d);
      expect(question.correctOptionId).toBe(String(d * factor + extra));
      expect(new Set(question.options.map((option) => option.label)).size).toBe(4);
      expect(question.options.some((option) => option.id === question.correctOptionId)).toBe(true);
    }
  });
});
