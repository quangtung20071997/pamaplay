import { ChildAge } from './child-age';

export type FamilyGameId = 'tidy' | 'pairs';
export type GameId = FamilyGameId | 'race';

interface GameCard {
  name: string;
  path: string;
  minAge: ChildAge;
  art: readonly string[];
  descriptions: Partial<Record<ChildAge, string>>;
}

export const games: Record<GameId, GameCard> = {
  tidy: {
    name: 'Dọn nhà cùng bé',
    path: 'don-nha',
    minAge: 3,
    art: ['🧺', '🧦', '⚽'],
    descriptions: {
      3: 'Đưa bóng và tất về đúng giỏ.',
      4: 'Cất quần áo và đồ chơi vào hai giỏ.',
      5: 'Xếp đồ vào ba giỏ của gia đình.',
      6: 'Thử đổi cách xếp, từ loại đồ sang kích thước.',
      7: 'Tìm ngăn vừa đúng loại đồ, vừa đúng cỡ.',
    },
  },
  pairs: {
    name: 'Lật thẻ tìm bạn',
    path: 'lat-the',
    minAge: 3,
    art: ['🐰', '🐟', '🐰'],
    descriptions: {
      3: 'Nhìn hình của bố mẹ, tìm bạn giống hệt.',
      4: 'Cùng xem rồi úp thẻ, tìm lại hai đôi bạn.',
      5: 'Mỗi người mở một thẻ, tìm đủ ba đôi.',
      6: 'Nhớ vị trí và tìm đủ bốn đôi bạn.',
      7: 'Tìm những đôi bạn trên hai bàn thẻ đã xáo.',
    },
  },
  race: {
    name: 'Đua tìm quy luật',
    path: 'race',
    minAge: 5,
    art: ['🐣', '🏁', '🦁'],
    descriptions: {
      5: 'Tìm hình còn thiếu trong dãy hai hình xen kẽ.',
      6: 'Nhìn nhóm ba hình lặp lại và đua về đích.',
      7: 'Tìm hình bị khuyết ở giữa dãy cùng bố mẹ.',
    },
  },
};

export const gameIds = Object.keys(games) as GameId[];
export function availableAt(id: GameId, age: ChildAge | null): age is ChildAge {
  return age !== null && age >= games[id].minAge;
}
