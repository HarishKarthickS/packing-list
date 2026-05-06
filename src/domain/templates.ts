import type { ItemCategory, TemplateLine, TripKind } from "./types";

const line = (
  name: string,
  category: ItemCategory,
  qty: number,
  notes = "",
): TemplateLine => ({ name, category, qty, notes });

export const TEMPLATES: Record<TripKind, { title: string; blurb: string; lines: TemplateLine[] }> = {
  weekend: {
    title: "Weekend bag",
    blurb: "Two nights, one bag — clothes, chargers, and a thin docs sleeve.",
    lines: [
      line("T-shirts", "clothes", 2),
      line("Bottoms", "clothes", 1),
      line("Underwear", "clothes", 2),
      line("Socks", "clothes", 2),
      line("Light jacket", "clothes", 1),
      line("ID / driver's license", "docs", 1),
      line("Hotel or host address", "docs", 1),
      line("Toothbrush", "toiletries", 1),
      line("Deodorant", "toiletries", 1),
      line("Phone charger", "electronics", 1),
      line("Earphones", "electronics", 1),
      line("Reusable water bottle", "misc", 1),
    ],
  },
  flight: {
    title: "Flight kit",
    blurb: "Cabin-safe docs, liquids, and a change of clothes if bags lag.",
    lines: [
      line("Passport / Aadhaar", "docs", 1, "Keep in zip pocket"),
      line("Boarding pass (print or screenshot)", "docs", 1),
      line("Booking emails", "docs", 1),
      line("Travel insurance card", "docs", 1),
      line("Change of clothes", "clothes", 1, "In cabin bag"),
      line("Compression socks", "clothes", 1),
      line("Empty 100ml bottles", "toiletries", 3, "TSA / CISF liquids bag"),
      line("Toothpaste", "toiletries", 1),
      line("Medications", "toiletries", 1, "Original boxes"),
      line("Power bank", "electronics", 1, "Cabin only"),
      line("Universal adapter", "electronics", 1),
      line("Noise-cancelling headphones", "electronics", 1),
      line("Neck pillow", "misc", 1),
      line("Snacks", "misc", 2),
    ],
  },
  beach: {
    title: "Beach week",
    blurb: "Sun, salt, and a dry bag for phones and tickets.",
    lines: [
      line("Swimwear", "clothes", 2),
      line("Cover-up / linen shirt", "clothes", 2),
      line("Shorts", "clothes", 3),
      line("Sandals", "clothes", 1),
      line("Sun hat", "clothes", 1),
      line("Sunscreen SPF 50", "toiletries", 1),
      line("After-sun lotion", "toiletries", 1),
      line("Insect repellent", "toiletries", 1),
      line("Waterproof phone pouch", "electronics", 1),
      line("ID for hotel check-in", "docs", 1),
      line("Reef-safe sunscreen extra", "toiletries", 1),
      line("Dry bag", "misc", 1),
      line("Microfiber towel", "misc", 1),
    ],
  },
};

export function templateLinesFor(kind: TripKind): TemplateLine[] {
  return TEMPLATES[kind].lines;
}
