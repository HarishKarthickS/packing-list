"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore, type TripDraft } from "@/data/store";
import { tripWindowError } from "@/domain/dates";
import { TRIP_KINDS, WEATHER_TAGS, type Trip } from "@/domain/types";

export function TripForm({ trip }: { trip?: Trip }) {
  const router = useRouter();
  const { createTrip, updateTrip, deleteTrip } = useStore();
  const [draft, setDraft] = useState<TripDraft>({
    destination: trip?.destination ?? "",
    startDate: trip?.startDate ?? "2026-08-14",
    endDate: trip?.endDate ?? "2026-08-16",
    weather: trip?.weather ?? "mild",
    kind: trip?.kind ?? "weekend",
    notes: trip?.notes ?? "",
  });
  const [formError, setFormError] = useState<string | null>(null);

  function patch<K extends keyof TripDraft>(key: K, value: TripDraft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.destination.trim()) {
      setFormError("Destination is required.");
      return;
    }
    const windowErr = tripWindowError(draft.startDate, draft.endDate);
    if (windowErr) {
      setFormError(windowErr);
      return;
    }
    if (trip) {
      updateTrip(trip.id, draft);
      router.push(`/trips/${trip.id}`);
    } else {
      const created = createTrip(draft);
      router.push(`/trips/${created.id}`);
    }
  }

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <label className="span-2">
        Destination
        <input
          value={draft.destination}
          onChange={(e) => patch("destination", e.target.value)}
          placeholder="Goa, Kochi, Tokyo…"
        />
      </label>
      <label>
        Start
        <input type="date" value={draft.startDate} onChange={(e) => patch("startDate", e.target.value)} />
      </label>
      <label>
        End
        <input type="date" value={draft.endDate} onChange={(e) => patch("endDate", e.target.value)} />
      </label>
      <label>
        Weather tag
        <select
          value={draft.weather}
          onChange={(e) => patch("weather", e.target.value as TripDraft["weather"])}
        >
          {WEATHER_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </label>
      <label>
        Trip type
        <select value={draft.kind} onChange={(e) => patch("kind", e.target.value as TripDraft["kind"])}>
          {TRIP_KINDS.map((kind) => (
            <option key={kind} value={kind}>
              {kind}
            </option>
          ))}
        </select>
      </label>
      <label className="span-2">
        Notes
        <textarea
          rows={3}
          value={draft.notes}
          onChange={(e) => patch("notes", e.target.value)}
          placeholder="Cabin bag only, monsoon, kids in tow…"
        />
      </label>
      {formError ? (
        <p className="span-2" role="alert" style={{ color: "var(--danger)", margin: 0 }}>
          {formError}
        </p>
      ) : null}
      <div className="span-2 actions">
        <button type="submit" className="btn">
          {trip ? "Save trip" : "Create trip"}
        </button>
        {trip ? (
          <button
            type="button"
            className="btn danger"
            onClick={() => {
              deleteTrip(trip.id);
              router.push("/");
            }}
          >
            Delete trip
          </button>
        ) : null}
      </div>
    </form>
  );
}
