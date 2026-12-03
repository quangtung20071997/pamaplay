export const childAges = [3, 4, 5, 6, 7] as const;
export type ChildAge = (typeof childAges)[number];

export function isChildAge(value: unknown): value is ChildAge {
  return childAges.some((age) => age === value);
}

export function levelForAge(age: ChildAge): number {
  if (age === 3 || age === 4) throw new RangeError('Trò đua dành cho bé từ 5 tuổi.');
  return { 5: 1, 6: 2, 7: 3 }[age];
}
