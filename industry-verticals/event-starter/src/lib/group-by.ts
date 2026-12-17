/** Groups items by a label, in the order the labels first appear. */
export const groupBy = <T>(items: T[], getLabel: (item: T) => string): [string, T[]][] => {
  const groups = new Map<string, T[]>();
  items.forEach((item) => {
    const label = getLabel(item);
    groups.set(label, [...(groups.get(label) ?? []), item]);
  });
  return [...groups.entries()];
};
