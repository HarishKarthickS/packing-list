"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "@/data/store";
import { searchAcrossTrips } from "@/domain/queries";
import { EmptyState, NothingMatches } from "./Status";

export function SearchScreen() {
  const { trips, items } = useStore();
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchAcrossTrips(trips, items, query), [trips, items, query]);

  return (
    <>
      <p className="kicker">Across bags</p>
      <h1>Search items</h1>
      <p className="lede">Find a charger, passport, or destination across every trip stored in this browser.</p>
      <input
        className="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="passport, charger, Kochi…"
        aria-label="Search packing items"
      />
      {!query.trim() ? (
        <EmptyState title="Type to search" body="Matches item names, notes, and trip destinations." />
      ) : hits.length === 0 ? (
        <NothingMatches query={query} />
      ) : (
        <ul className="hit-list">
          {hits.map(({ trip, item }) => (
            <li key={item.id}>
              <Link href={`/trips/${trip.id}`}>
                <strong>
                  {item.qty}× {item.name}
                </strong>
                <span className="meta">
                  {trip.destination} · {item.category}
                  {item.packed ? " · packed" : " · still open"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
