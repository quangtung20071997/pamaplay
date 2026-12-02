import { PuzzleQuestion } from '../models';
import { IPuzzleGenerator } from './puzzle-generator.interface';
import { newId, shuffle } from './puzzle-tools';

export class ParentSequenceGenerator implements IPuzzleGenerator {
  readonly id = 'parent-sequence';
  readonly name = 'Tìm số tiếp theo';
  readonly supportedRole = 'parent';
  readonly category = 'logic_sequence';
  private previousStart = 0;

  constructor(private readonly random = Math.random) {}

  generate(level = 2): PuzzleQuestion {
    let first = 1 + Math.floor(this.random() * 8);
    if (first === this.previousStart) first = (first % 8) + 1;
    this.previousStart = first;
    const factor = 2 + Math.floor(this.random() * Math.min(2, Math.max(1, level)));
    const extra = 1 + Math.floor(this.random() * 5);
    const terms = [first];
    while (terms.length < 5) terms.push(terms[terms.length - 1] * factor + extra);
    const answer = terms.pop()!;
    const values = shuffle([answer, answer - extra, answer + 1, answer + factor], this.random);
    return {
      id: newId(),
      role: 'parent',
      category: 'logic_sequence',
      difficultyLevel: level,
      promptText: 'Số tiếp theo là số nào?',
      promptVisuals: [
        ...terms.map((n) => ({ kind: 'text' as const, label: String(n) })),
        { kind: 'slot', label: '?' },
      ],
      options: values.map((n) => ({ id: String(n), label: String(n), ariaLabel: 'Số ' + n })),
      correctOptionId: String(answer),
      pedagogicalHint: 'Các khoảng cách giữa hai số liên tiếp thay đổi như thế nào?',
    };
  }
}
