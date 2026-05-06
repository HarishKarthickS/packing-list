import { TEMPLATES } from "./templates";
import type { PackItem, Trip } from "./types";
import { tripProgress } from "./progress";
import { formatTripWindow } from "./dates";

function mark(packed: boolean): string {
  return packed ? "[x]" : "[ ]";
}

export function shareTripAsText(trip: Trip, items: PackItem[]): string {
  const { packed, total, percent } = tripProgress(items);
  const lines = [
    `Kitbag — ${trip.destination}`,
    `${formatTripWindow(trip.startDate, trip.endDate)} · ${trip.weather} · ${TEMPLATES[trip.kind].title}`,
    `Progress: ${packed}/${total} packed (${percent}%)`,
  ];
  if (trip.notes.trim()) lines.push(`Notes: ${trip.notes.trim()}`);
  lines.push("");

  const cats = [...new Set(items.map((item) => item.category))];
  for (const category of cats) {
    lines.push(category.toUpperCase());
    for (const item of items.filter((row) => row.category === category)) {
      const note = item.notes.trim() ? ` — ${item.notes.trim()}` : "";
      lines.push(`${mark(item.packed)} ${item.qty}× ${item.name}${note}`);
    }
    lines.push("");
  }

  if (items.length === 0) {
    lines.push("(no items yet — apply a template or add gear)");
  }

  return lines.join("\n").trim() + "\n";
}
