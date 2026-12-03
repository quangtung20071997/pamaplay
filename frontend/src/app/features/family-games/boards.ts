import { shuffle } from '../../core/engines/puzzle-tools';
import { ChildAge } from '../../core/models/child-age';
import { PlayerRole } from '../../core/models/player.dto';

export interface Picture {
  icon: string;
  name: string;
}
type Group = 'clothes' | 'toys' | 'food';
interface ObjectPicture extends Picture {
  group: Group;
}
const objects: ObjectPicture[] = [
  { icon: '🧦', name: 'Đôi tất', group: 'clothes' },
  { icon: '👕', name: 'Áo phông', group: 'clothes' },
  { icon: '🧥', name: 'Áo khoác', group: 'clothes' },
  { icon: '🧢', name: 'Mũ', group: 'clothes' },
  { icon: '⚽', name: 'Quả bóng', group: 'toys' },
  { icon: '🧸', name: 'Gấu bông', group: 'toys' },
  { icon: '🪁', name: 'Cái diều', group: 'toys' },
  { icon: '🪀', name: 'Con quay dây', group: 'toys' },
  { icon: '🍌', name: 'Quả chuối', group: 'food' },
  { icon: '🥕', name: 'Củ cà rốt', group: 'food' },
  { icon: '🍎', name: 'Quả táo', group: 'food' },
  { icon: '🥖', name: 'Bánh mì', group: 'food' },
];
const animals: Picture[] = [
  { icon: '🐰', name: 'Thỏ' },
  { icon: '🐟', name: 'Cá' },
  { icon: '🐱', name: 'Mèo' },
  { icon: '🐸', name: 'Ếch' },
  { icon: '🐢', name: 'Rùa' },
  { icon: '🐶', name: 'Chó' },
];
const groupLabels: Record<Group, Picture> = {
  clothes: { name: 'Quần áo', icon: '👕' },
  toys: { name: 'Đồ chơi', icon: '🧸' },
  food: { name: 'Đồ ăn', icon: '🍎' },
};
export const sizeNames = ['nhỏ', 'vừa', 'lớn'] as const;
const sizeIcons = ['▫️', '◻️', '⬜'];
export type SortRule = 'picture' | 'group' | 'size' | 'group-size';
export interface ShelfItem extends ObjectPicture {
  id: number;
  size: number;
}
export interface Basket extends Picture {
  key: string;
  size?: number;
}
export interface SortBoard {
  kind: 'tidy';
  age: ChildAge;
  total: number;
  done: number;
  turn: number;
  shelf: ShelfItem[];
  active: ShelfItem | null;
  errors: number;
  rule: SortRule;
  newRule: boolean;
  lastFiled: ShelfItem | null;
}

function shelfPictures(age: ChildAge, total: number, random: () => number): ObjectPicture[] {
  if (age === 3) {
    const pair = [objects[4], objects[0]];
    return [...shuffle(pair, random), pair[Math.floor(random() * 2)]];
  }
  const allGroups = age === 5 || age === 6;
  const pool = shuffle(
    allGroups ? objects : objects.filter((item) => item.group !== 'food'),
    random,
  );
  if (age === 7) {
    const toys = pool.filter((i) => i.group === 'toys').slice(0, 3);
    const clothes = pool.filter((i) => i.group === 'clothes').slice(0, 3);
    return shuffle([...toys, ...clothes], random);
  }
  // Include every displayed group before filling the remaining spots.
  const examples = Array.from(new Set(pool.map((item) => item.group))).map((group) =>
    pool.find((item) => item.group === group)!,
  );
  const extra = pool.filter((item) => !examples.includes(item));
  return shuffle([...examples, ...extra.slice(0, total - examples.length)], random);
}

export function tidyBoard(age: ChildAge, random = Math.random, demo = false): SortBoard {
  const counts = { 3: 3, 4: 4, 5: 5, 6: 6, 7: 6 };
  const total = demo ? 1 : counts[age];
  const cards = demo ? [objects[4]] : shelfPictures(age, total, random);
  const groupCounts = { clothes: 0, toys: 0, food: 0 };
  return {
    kind: 'tidy',
    age,
    total,
    done: 0,
    turn: 0,
    active: null,
    errors: 0,
    newRule: false,
    lastFiled: null,
    rule: demo || age === 3 ? 'picture' : age === 7 ? 'group-size' : 'group',
    shelf: cards.map((card, id) => ({
      ...card,
      id,
      size: age === 7 ? (groupCounts[card.group]++ % 2) * 2 : 1,
    })),
  };
}

export function baskets(board: SortBoard): Basket[] {
  switch (board.rule) {
    case 'picture':
      return [objects[4], objects[0]].map((item) => ({ ...item, key: item.icon }));
    case 'size':
      return sizeNames.map((name, size) => ({
        key: String(size),
        name: 'Cỡ ' + name,
        icon: sizeIcons[size],
        size,
      }));
    case 'group-size':
      return (['toys', 'clothes'] as const).flatMap((group) =>
        [0, 2].map((size) => ({
          key: group + size,
          icon: groupLabels[group].icon,
          name: groupLabels[group].name + ' ' + sizeNames[size],
          size,
        })),
      );
    case 'group':
      return (
        board.age === 4 ? (['clothes', 'toys'] as const) : (['clothes', 'toys', 'food'] as const)
      ).map((group) => ({ ...groupLabels[group], key: group }));
  }
}
export function destination(rule: SortRule, item: ShelfItem): string {
  switch (rule) {
    case 'picture':
      return item.icon;
    case 'group':
      return item.group;
    case 'size':
      return String(item.size);
    case 'group-size':
      return item.group + item.size;
  }
}

export function offer(board: SortBoard, id: number): SortBoard {
  const item = board.shelf.slice(0, 2).find((i) => i.id === id);
  return item && !board.active && !board.newRule
    ? { ...board, active: item, errors: 0, lastFiled: null }
    : board;
}
export function fileItem(board: SortBoard, key: string): SortBoard {
  const item = board.active;
  if (!item || board.newRule || !baskets(board).some((bin) => bin.key === key)) return board;
  if (destination(board.rule, item) !== key) return { ...board, errors: board.errors + 1 };
  const done = board.done + 1;
  const newRule = board.age === 6 && done === 3;
  const remaining = board.shelf.filter((i) => i.id !== item.id);
  return {
    ...board,
    done,
    active: null,
    errors: 0,
    turn: board.turn + 1,
    lastFiled: item,
    shelf: newRule ? remaining.map((item, size) => ({ ...item, size })) : remaining,
    newRule,
    rule: newRule ? 'size' : board.rule,
  };
}

export interface PairBoard {
  kind: 'pairs';
  age: ChildAge;
  total: number;
  done: number;
  turn: number;
  errors: number;
  peek: boolean;
  cards: Record<PlayerRole, Picture[]>;
  picked: Record<PlayerRole, number | null>;
  matched: string[];
}
export function pairBoard(
  age: ChildAge,
  narrow: boolean,
  random = Math.random,
  demo = false,
): PairBoard {
  const total = demo ? 1 : { 3: 2, 4: 2, 5: 3, 6: 4, 7: narrow ? 4 : 6 }[age];
  const pool = age === 7 && narrow ? animals : [...animals, ...objects.slice(0, 6)];
  const deck = demo ? [animals[0]] : shuffle(pool, random).slice(0, total);
  return {
    kind: 'pairs',
    age,
    total,
    done: 0,
    turn: 0,
    errors: 0,
    peek: !demo,
    cards: { child: shuffle(deck, random), parent: shuffle(deck, random) },
    picked: { child: null, parent: null },
    matched: [],
  };
}
export function missedPair(board: PairBoard): boolean {
  return board.picked.child !== null && board.picked.parent !== null;
}
export function flip(board: PairBoard, role: PlayerRole, index: number): PairBoard {
  const card = board.cards[role][index];
  if (board.peek || !card || board.picked[role] !== null || board.matched.includes(card.icon))
    return board;
  const picked = { ...board.picked, [role]: index };
  if (picked.child === null || picked.parent === null) return { ...board, picked };
  if (board.cards.child[picked.child].icon !== board.cards.parent[picked.parent].icon)
    return { ...board, picked, errors: board.errors + 1 };
  return {
    ...board,
    done: board.done + 1,
    turn: board.turn + 1,
    errors: 0,
    picked: { child: null, parent: null },
    matched: [...board.matched, card.icon],
  };
}
export function coverMiss(board: PairBoard): PairBoard {
  return missedPair(board)
    ? { ...board, turn: board.turn + 1, picked: { child: null, parent: null } }
    : board;
}
export type FamilyBoard = SortBoard | PairBoard;
