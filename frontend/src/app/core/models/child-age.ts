export const childAges = [5, 6, 7] as const;
export type ChildAge = (typeof childAges)[number];

export function isChildAge(value: unknown): value is ChildAge {
  return value === 5 || value === 6 || value === 7;
}

export function levelForAge(age: ChildAge): number {
  return age - 4;
}
