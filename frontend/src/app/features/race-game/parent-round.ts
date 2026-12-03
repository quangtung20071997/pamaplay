import { ParentKind, kindNames, parentKinds } from '../../core/engines/parent-questions';
import { PuzzleQuestion } from '../../core/models';
import { ParentLevel } from '../../core/models/parent-level';

interface ParentTurn {
  kind: ParentKind;
  shownAt: number;
  attempts: number;
  mistakes: number;
  firstRight: boolean;
  firstResponseMs: number | null;
  swapped: boolean;
}

export class ParentRound {
  private turns: ParentTurn[] = [];
  show(question: PuzzleQuestion, elapsed: number): void {
    this.turns.push({
      kind: question.category as ParentKind,
      shownAt: elapsed,
      attempts: 0,
      mistakes: 0,
      firstRight: false,
      firstResponseMs: null,
      swapped: false,
    });
  }
  answer(correct: boolean, elapsed: number): void {
    const turn = this.turns[this.turns.length - 1];
    if (turn.attempts === 0) {
      turn.firstResponseMs = elapsed - turn.shownAt;
      turn.firstRight = correct;
    }
    turn.attempts++;
    if (!correct) turn.mistakes++;
  }
  swap(): void {
    this.turns[this.turns.length - 1].swapped = true;
  }

  summarize(
    level: ParentLevel,
    parentScore: number,
    childScore: number,
    previousStrong: ParentLevel | null,
  ) {
    const byKind = parentKinds.map((kind) => {
      const turns = this.turns.filter((t) => t.kind === kind);
      const times = turns
        .flatMap((t) => (t.firstResponseMs === null ? [] : [t.firstResponseMs]))
        .sort((a, b) => a - b);
      const mid = Math.floor(times.length / 2);
      const medianMs = times.length
        ? (times[mid] + times[Math.floor((times.length - 1) / 2)]) / 2
        : null;
      return {
        kind,
        name: kindNames[kind],
        shown: turns.length,
        answered: times.length,
        firstRight: turns.filter((t) => t.firstRight).length,
        swapped: turns.filter((t) => t.swapped).length,
        struggled: turns.filter((t) => t.mistakes >= 2).length,
        medianMs,
      };
    });
    const answered = byKind.reduce((n, k) => n + k.answered, 0);
    const firstRight = byKind.reduce((n, k) => n + k.firstRight, 0);
    const swapped = byKind.reduce((n, k) => n + k.swapped, 0);
    const strong =
      parentScore >= 5 &&
      parentScore - childScore >= 3 &&
      answered > 0 &&
      firstRight / answered >= 0.8;
    let suggested: ParentLevel | null = null;
    if (level > 1 && swapped >= 2) suggested = level === 3 ? 2 : 1;
    else if (level < 3 && strong && previousStrong === level) suggested = level === 1 ? 2 : 3;
    return { byKind, strongLevel: strong ? level : null, suggested };
  }
}
