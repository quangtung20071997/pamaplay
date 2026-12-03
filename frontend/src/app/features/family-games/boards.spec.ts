import { childAges } from '../../core/models/child-age';
import {
  baskets,
  coverMiss,
  destination,
  fileItem,
  flip,
  missedPair,
  offer,
  pairBoard,
  tidyBoard,
} from './boards';

function randomSeed(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
describe('Bàn chơi hợp tác cho năm độ tuổi', () => {
  for (const age of childAges) {
    it('gives every item exactly one basket and can finish at age ' + age, () => {
      for (let seed = 0; seed < 100; seed++) {
        const random = randomSeed(seed);
        let b = tidyBoard(age, random);
        const total = b.total;
        while (b.shelf.length) {
          if (b.newRule) {
            expect(age).toBe(6);
            expect(b.done).toBe(3);
            expect(b.rule).toBe('size');
            b = { ...b, newRule: false };
          }
          const item = b.shelf[Math.floor(random() * Math.min(2, b.shelf.length))];
          const key = destination(b.rule, item);
          expect(baskets(b).filter((bin) => bin.key === key)).toHaveLength(1);
          const active = offer(b, item.id);
          expect(offer(active, item.id)).toBe(active);
          const wrong = fileItem(active, baskets(b).find((bin) => bin.key !== key)!.key);
          expect(wrong.active).toBe(item);
          expect(wrong.done).toBe(b.done);
          b = fileItem(wrong, key);
          expect(fileItem(b, key)).toBe(b);
        }
        expect(b.done).toBe(total);
      }
    });
    it('matches equal decks once per pair in either input order at age ' + age, () => {
      for (let seed = 0; seed < 100; seed++) {
        let b = pairBoard(age, Boolean(seed % 2), randomSeed(seed));
        expect(new Set(b.cards.parent.map((p) => p.icon)).size).toBe(b.total);
        expect(flip(b, 'child', 0)).toBe(b);
        b = { ...b, peek: false };
        const first = seed % 2 ? 'parent' : 'child',
          other = first === 'parent' ? 'child' : 'parent';
        for (const [i, card] of b.cards[first].entries()) {
          const matching = b.cards[other].findIndex((p) => p.icon === card.icon);
          if (i === 0) {
            const miss = flip(flip(b, first, i), other, (matching + 1) % b.total);
            expect(missedPair(miss)).toBe(true);
            expect(flip(miss, other, matching)).toBe(miss);
            b = coverMiss(miss);
          }
          const half = flip(b, first, i);
          expect(flip(half, first, i)).toBe(half);
          b = flip(half, other, matching);
          expect(flip(b, first, i)).toBe(b);
        }
        expect(b.done).toBe(b.total);
      }
    });
  }
  it('uses six slots on a wide board and four animals on a compact board for age seven', () => {
    expect(pairBoard(7, false).total).toBe(6);
    expect(pairBoard(7, true).total).toBe(4);
  });
});
