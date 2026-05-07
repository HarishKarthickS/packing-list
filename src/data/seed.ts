import type { AppSnapshot, PackItem, Trip } from "@/domain/types";

export const KOCHI_TRIP_ID = "trip_kochi_flight";
export const GOKARNA_TRIP_ID = "trip_gokarna_weekend";

const kochi: Trip = {
  id: KOCHI_TRIP_ID,
  destination: "Kochi (from Bengaluru)",
  startDate: "2026-06-12",
  endDate: "2026-06-16",
  weather: "rain",
  kind: "flight",
  notes: "Monsoon long weekend. Keep electronics in cabin bag.",
  createdAt: "2026-05-01T08:00:00.000Z",
};

const gokarna: Trip = {
  id: GOKARNA_TRIP_ID,
  destination: "Gokarna",
  startDate: "2026-07-03",
  endDate: "2026-07-05",
  weather: "hot",
  kind: "weekend",
  notes: "Empty weekend shell — apply the weekend or beach template.",
  createdAt: "2026-05-02T08:00:00.000Z",
};

function item(
  id: string,
  name: string,
  category: PackItem["category"],
  qty: number,
  packed: boolean,
  notes = "",
): PackItem {
  return { id, tripId: KOCHI_TRIP_ID, name, category, qty, packed, notes };
}

const kochiItems: PackItem[] = [
  item("item_k1", "Passport / Aadhaar", "docs", 1, true, "Zip pocket"),
  item("item_k2", "Boarding pass screenshot", "docs", 1, true),
  item("item_k3", "Indigo booking email", "docs", 1, true),
  item("item_k4", "Travel insurance card", "docs", 1, false),
  item("item_k5", "Rain jacket", "clothes", 1, true),
  item("item_k6", "T-shirts", "clothes", 4, true),
  item("item_k7", "Trousers", "clothes", 2, true),
  item("item_k8", "Underwear", "clothes", 4, true),
  item("item_k9", "Socks", "clothes", 4, true),
  item("item_k10", "Change of clothes (cabin)", "clothes", 1, false),
  item("item_k11", "Toothbrush", "toiletries", 1, true),
  item("item_k12", "Toothpaste", "toiletries", 1, true),
  item("item_k13", "Medications", "toiletries", 1, true, "Allergy tabs"),
  item("item_k14", "Empty 100ml bottles", "toiletries", 3, true),
  item("item_k15", "Phone charger", "electronics", 1, true),
  item("item_k16", "Power bank", "electronics", 1, true, "Cabin only"),
  item("item_k17", "Universal adapter", "electronics", 1, true),
  item("item_k18", "Headphones", "electronics", 1, true),
  item("item_k19", "Neck pillow", "misc", 1, true),
  item("item_k20", "Umbrella", "misc", 1, true),
];

export function seedSnapshot(): AppSnapshot {
  return {
    version: 1,
    trips: [kochi, gokarna],
    items: kochiItems,
  };
}
