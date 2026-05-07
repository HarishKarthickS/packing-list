import type { AppSnapshot } from "@/domain/types";

export const STORAGE_KEY = "kitbag.packing.v1";

export class StorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageError";
  }
}

export function loadSnapshot(): AppSnapshot | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as AppSnapshot;
    if (parsed.version !== 1 || !Array.isArray(parsed.trips) || !Array.isArray(parsed.items)) {
      throw new StorageError("Saved packing data is the wrong shape.");
    }
    return parsed;
  } catch (error) {
    if (error instanceof StorageError) throw error;
    throw new StorageError("Could not read saved packing data.");
  }
}

export function saveSnapshot(snapshot: AppSnapshot): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    throw new StorageError("Could not save packing data to this browser.");
  }
}

export function clearSnapshot(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
