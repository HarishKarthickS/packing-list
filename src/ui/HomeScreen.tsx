"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "@/data/store";
import { formatTripWindow, nightsBetween } from "@/domain/dates";
import { tripProgress } from "@/domain/progress";
import { tripsMatching } from "@/domain/queries";
import { TEMPLATES } from "@/domain/templates";
import { EmptyState, NothingMatches } from "./Status";

export function HomeScreen() {
  const { trips, items } = useStore();
  const [query, setQuery] = useState("");
  const visible = useMemo(() => tripsMatching(trips, query), [trips, query]);

  return (
    <>
      <div className="row-between">
        <div>
          <p className="kicker">Upcoming bags</p>
          <h1>Trips</h1>
          <p className="lede">
            Destination, dates, and a weather tag on each luggage card. Progress is packed items over
            the full list.
          </p>
        </div>
        <Link href="/trips/new" className="btn">
          New trip
        </Link>
      </div>
      <input
        className="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter by destination, weather, or trip type"
        aria-label="Filter trips"
      />
      {trips.length === 0 ? (
        <EmptyState
          title="No trips yet"
          body="Start a weekend, flight, or beach trip, then generate items from a template."
          action={
            <Link href="/trips/new" className="btn">
              Create a trip
            </Link>
          }
        />
      ) : visible.length === 0 ? (
        <NothingMatches query={query} />
      ) : (
        <ul className="trip-grid">
          {visible.map((trip) => {
            const stats = tripProgress(items.filter((item) => item.tripId === trip.id));
            return (
              <li key={trip.id}>
                <Link href={`/trips/${trip.id}`} className="luggage-card">
                  <div>
                    <p className="kicker">{TEMPLATES[trip.kind].title}</p>
                    <h2>{trip.destination}</h2>
                    <p className="meta">
                      {formatTripWindow(trip.startDate, trip.endDate)} · {nightsBetween(trip.startDate, trip.endDate)} nights
                    </p>
                    <div className="pills">
                      <span className={`pill ${trip.weather}`}>{trip.weather}</span>
                      <span className="pill">
                        {stats.total === 0 ? "empty list" : `${stats.packed}/${stats.total} packed`}
                      </span>
                    </div>
                  </div>
                  <div className="ring" style={{ ["--pct" as string]: stats.percent }}>
                    <span>{stats.percent}%</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
