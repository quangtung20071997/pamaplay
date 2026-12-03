export const parentLevels = [1, 2, 3] as const;
export type ParentLevel = (typeof parentLevels)[number];
export const levelNames: Record<ParentLevel, string> = {
  1: 'Thư thả',
  2: 'Vừa sức',
  3: 'Thử thách',
};
export const levelExamples: Record<ParentLevel, string> = {
  1: 'Ví dụ: Có 7 nghìn, thêm mấy nghìn thì đủ 10 nghìn?',
  2: 'Ví dụ: Số nào tiếp theo? 28, 25, 22, 19, …',
  3: 'Ví dụ: Có 30 quả cam, thêm 8 rồi dùng 5. Còn mấy quả?',
};
export function isParentLevel(level: unknown): level is ParentLevel {
  return level === 1 || level === 2 || level === 3;
}
