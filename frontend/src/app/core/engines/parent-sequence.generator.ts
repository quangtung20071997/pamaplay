import { ParentLevel } from '../models/parent-level';

// Each entry includes the missing final term. Only whole sequences within the level's bounds are eligible.
export function parentSequences(level: ParentLevel, limit: number): number[][] {
  const patterns =
    level === 1
      ? [[1], [2], [5]]
      : level === 2
        ? [[2], [3], [5], [-2], [-3], [-5]]
        : [
            [1, 2],
            [2, 1],
            [2, 3],
            [3, 2],
            [2, 5],
            [5, 2],
          ];
  const length = level === 3 ? 6 : 5;
  const sequences: number[][] = [];
  for (const pattern of patterns) {
    for (let start = 0; start <= limit; start++) {
      const terms = [start];
      while (terms.length < length) {
        const step = pattern[(terms.length - 1) % pattern.length];
        terms.push(terms[terms.length - 1] + step);
      }
      if (terms.every((n) => n >= 0 && n <= limit)) sequences.push(terms);
    }
  }
  return sequences;
}
