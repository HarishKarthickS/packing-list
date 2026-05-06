import type { PackItem } from "./types";

export function tripProgress(items: PackItem[]): { packed: number; total: number; percent: number } {
  const total = items.length;
  const packed = items.filter((item) => item.packed).length;
  const percent = total === 0 ? 0 : Math.round((packed / total) * 100);
  return { packed, total, percent };
}

export function itemsByCategory(items: PackItem[]) {
  const groups = new Map<PackItem["category"], PackItem[]>();
  for (const item of items) {
    const list = groups.get(item.category) ?? [];
    list.push(item);
    groups.set(item.category, list);
  }
  return groups;
}
