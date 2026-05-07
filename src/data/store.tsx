"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { templateLinesFor } from "@/domain/templates";
import type {
  AppSnapshot,
  ItemCategory,
  PackItem,
  Trip,
  TripKind,
  WeatherTag,
} from "@/domain/types";
import { createId, nowIso } from "./ids";
import { seedSnapshot } from "./seed";
import { loadSnapshot, saveSnapshot, StorageError } from "./storage";

export interface TripDraft {
  destination: string;
  startDate: string;
  endDate: string;
  weather: WeatherTag;
  kind: TripKind;
  notes: string;
}

export interface ItemDraft {
  name: string;
  category: ItemCategory;
  qty: number;
  notes: string;
}

interface StoreValue {
  ready: boolean;
  error: string | null;
  trips: Trip[];
  items: PackItem[];
  clearError: () => void;
  reloadFromSeed: () => void;
  createTrip: (draft: TripDraft) => Trip;
  updateTrip: (id: string, draft: TripDraft) => void;
  deleteTrip: (id: string) => void;
  duplicateTrip: (id: string) => Trip | null;
  applyTemplate: (tripId: string, kind?: TripKind) => number;
  addItem: (tripId: string, draft: ItemDraft) => PackItem | null;
  updateItem: (id: string, draft: ItemDraft) => void;
  togglePacked: (id: string) => void;
  removeItem: (id: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function persist(snapshot: AppSnapshot, setError: (msg: string | null) => void) {
  try {
    saveSnapshot(snapshot);
    setError(null);
  } catch (error) {
    const message = error instanceof StorageError ? error.message : "Save failed.";
    setError(message);
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [items, setItems] = useState<PackItem[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apply = useCallback((nextTrips: Trip[], nextItems: PackItem[]) => {
    setTrips(nextTrips);
    setItems(nextItems);
    persist({ version: 1, trips: nextTrips, items: nextItems }, setError);
  }, []);

  useEffect(() => {
    try {
      const loaded = loadSnapshot();
      if (loaded) {
        setTrips(loaded.trips);
        setItems(loaded.items);
      } else {
        const seed = seedSnapshot();
        setTrips(seed.trips);
        setItems(seed.items);
        persist(seed, setError);
      }
    } catch (err) {
      const message = err instanceof StorageError ? err.message : "Could not load packing data.";
      setError(message);
      const seed = seedSnapshot();
      setTrips(seed.trips);
      setItems(seed.items);
    } finally {
      setReady(true);
    }
  }, []);

  const reloadFromSeed = useCallback(() => {
    const seed = seedSnapshot();
    apply(seed.trips, seed.items);
  }, [apply]);

  const createTrip = useCallback(
    (draft: TripDraft) => {
      const trip: Trip = {
        id: createId("trip"),
        destination: draft.destination.trim(),
        startDate: draft.startDate,
        endDate: draft.endDate,
        weather: draft.weather,
        kind: draft.kind,
        notes: draft.notes.trim(),
        createdAt: nowIso(),
      };
      apply([trip, ...trips], items);
      return trip;
    },
    [apply, items, trips],
  );

  const updateTrip = useCallback(
    (id: string, draft: TripDraft) => {
      apply(
        trips.map((trip) =>
          trip.id === id
            ? {
                ...trip,
                destination: draft.destination.trim(),
                startDate: draft.startDate,
                endDate: draft.endDate,
                weather: draft.weather,
                kind: draft.kind,
                notes: draft.notes.trim(),
              }
            : trip,
        ),
        items,
      );
    },
    [apply, items, trips],
  );

  const deleteTrip = useCallback(
    (id: string) => {
      apply(
        trips.filter((trip) => trip.id !== id),
        items.filter((item) => item.tripId !== id),
      );
    },
    [apply, items, trips],
  );

  const duplicateTrip = useCallback(
    (id: string) => {
      const source = trips.find((trip) => trip.id === id);
      if (!source) return null;
      const newId = createId("trip");
      const copy: Trip = {
        ...source,
        id: newId,
        destination: `${source.destination} copy`,
        createdAt: nowIso(),
      };
      const copiedItems = items
        .filter((item) => item.tripId === id)
        .map((item) => ({ ...item, id: createId("item"), tripId: newId }));
      apply([copy, ...trips], [...copiedItems, ...items]);
      return copy;
    },
    [apply, items, trips],
  );

  const applyTemplate = useCallback(
    (tripId: string, kind?: TripKind) => {
      const trip = trips.find((row) => row.id === tripId);
      if (!trip) return 0;
      const existing = new Set(
        items.filter((item) => item.tripId === tripId).map((item) => item.name.toLowerCase()),
      );
      const added: PackItem[] = [];
      for (const line of templateLinesFor(kind ?? trip.kind)) {
        if (existing.has(line.name.toLowerCase())) continue;
        added.push({
          id: createId("item"),
          tripId,
          name: line.name,
          category: line.category,
          qty: line.qty,
          packed: false,
          notes: line.notes,
        });
        existing.add(line.name.toLowerCase());
      }
      if (added.length) apply(trips, [...items, ...added]);
      return added.length;
    },
    [apply, items, trips],
  );

  const addItem = useCallback(
    (tripId: string, draft: ItemDraft) => {
      const name = draft.name.trim();
      if (!name) return null;
      const row: PackItem = {
        id: createId("item"),
        tripId,
        name,
        category: draft.category,
        qty: Math.max(1, Math.round(draft.qty) || 1),
        packed: false,
        notes: draft.notes.trim(),
      };
      apply(trips, [...items, row]);
      return row;
    },
    [apply, items, trips],
  );

  const updateItem = useCallback(
    (id: string, draft: ItemDraft) => {
      apply(
        trips,
        items.map((item) =>
          item.id === id
            ? {
                ...item,
                name: draft.name.trim() || item.name,
                category: draft.category,
                qty: Math.max(1, Math.round(draft.qty) || 1),
                notes: draft.notes.trim(),
              }
            : item,
        ),
      );
    },
    [apply, items, trips],
  );

  const togglePacked = useCallback(
    (id: string) => {
      apply(
        trips,
        items.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item)),
      );
    },
    [apply, items, trips],
  );

  const removeItem = useCallback(
    (id: string) => {
      apply(
        trips,
        items.filter((item) => item.id !== id),
      );
    },
    [apply, items, trips],
  );

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      error,
      trips,
      items,
      clearError: () => setError(null),
      reloadFromSeed,
      createTrip,
      updateTrip,
      deleteTrip,
      duplicateTrip,
      applyTemplate,
      addItem,
      updateItem,
      togglePacked,
      removeItem,
    }),
    [
      ready,
      error,
      trips,
      items,
      reloadFromSeed,
      createTrip,
      updateTrip,
      deleteTrip,
      duplicateTrip,
      applyTemplate,
      addItem,
      updateItem,
      togglePacked,
      removeItem,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
