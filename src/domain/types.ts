export type WeatherTag = "hot" | "mild" | "cold" | "rain" | "mixed";
export type TripKind = "weekend" | "flight" | "beach";
export type ItemCategory = "clothes" | "docs" | "toiletries" | "electronics" | "misc";

export const WEATHER_TAGS: WeatherTag[] = ["hot", "mild", "cold", "rain", "mixed"];
export const TRIP_KINDS: TripKind[] = ["weekend", "flight", "beach"];
export const ITEM_CATEGORIES: ItemCategory[] = [
  "clothes",
  "docs",
  "toiletries",
  "electronics",
  "misc",
];

export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  weather: WeatherTag;
  kind: TripKind;
  notes: string;
  createdAt: string;
}

export interface PackItem {
  id: string;
  tripId: string;
  name: string;
  category: ItemCategory;
  qty: number;
  packed: boolean;
  notes: string;
}

export interface AppSnapshot {
  version: 1;
  trips: Trip[];
  items: PackItem[];
}

export interface TemplateLine {
  name: string;
  category: ItemCategory;
  qty: number;
  notes: string;
}
