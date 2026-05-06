import type { ItemCategory, PackItem, Trip } from "./types";

export function itemsForTrip(items: PackItem[], tripId: string): PackItem[] {
  return items.filter((item) => item.tripId === tripId);
}

export function filterItems(
  items: PackItem[],
  opts: { query: string; category: ItemCategory | "all"; packed: "all" | "packed" | "open" },
): PackItem[] {
  const q = opts.query.trim().toLowerCase();
  return items.filter((item) => {
    if (opts.category !== "all" && item.category !== opts.category) return false;
    if (opts.packed === "packed" && !item.packed) return false;
    if (opts.packed === "open" && item.packed) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });
}

export function searchAcrossTrips(
  trips: Trip[],
  items: PackItem[],
  query: string,
): { trip: Trip; item: PackItem }[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: { trip: Trip; item: PackItem }[] = [];
  for (const item of items) {
    const trip = trips.find((row) => row.id === item.tripId);
    if (!trip) continue;
    const hay = `${item.name} ${item.notes} ${trip.destination} ${trip.notes}`.toLowerCase();
    if (hay.includes(q)) hits.push({ trip, item });
  }
  return hits;
}

export function tripsMatching(trips: Trip[], query: string): Trip[] {
  const q = query.trim().toLowerCase();
  if (!q) return trips;
  return trips.filter((trip) =>
    `${trip.destination} ${trip.notes} ${trip.kind} ${trip.weather}`.toLowerCase().includes(q),
  );
}
