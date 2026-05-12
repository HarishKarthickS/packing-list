"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore, type ItemDraft } from "@/data/store";
import { formatTripWindow, nightsBetween } from "@/domain/dates";
import { itemsByCategory, tripProgress } from "@/domain/progress";
import { filterItems } from "@/domain/queries";
import { shareTripAsText } from "@/domain/share";
import { TEMPLATES } from "@/domain/templates";
import { ITEM_CATEGORIES, type ItemCategory, type PackItem, type Trip } from "@/domain/types";
import { EmptyState, NothingMatches } from "./Status";

export function TripScreen({ trip }: { trip: Trip }) {
  const { items, applyTemplate, addItem, duplicateTrip } = useStore();
  const tripItems = items.filter((item) => item.tripId === trip.id);
  const stats = tripProgress(tripItems);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ItemCategory | "all">("all");
  const [packed, setPacked] = useState<"all" | "packed" | "open">("all");
  const [copied, setCopied] = useState(false);
  const [dupNote, setDupNote] = useState<string | null>(null);
  const [draft, setDraft] = useState<ItemDraft>({
    name: "",
    category: "clothes",
    qty: 1,
    notes: "",
  });

  const visible = useMemo(
    () => filterItems(tripItems, { query, category, packed }),
    [tripItems, query, category, packed],
  );
  const grouped = itemsByCategory(visible);

  async function copyShare() {
    const text = shareTripAsText(trip, tripItems);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <div className="row-between">
        <div>
          <p className="kicker">{TEMPLATES[trip.kind].title}</p>
          <h1>{trip.destination}</h1>
          <p className="lede">
            {formatTripWindow(trip.startDate, trip.endDate)} · {nightsBetween(trip.startDate, trip.endDate)}{" "}
            nights · weather {trip.weather}
            {trip.notes ? ` — ${trip.notes}` : ""}
          </p>
        </div>
        <div className="actions">
          <Link className="btn ghost" href={`/trips/${trip.id}/edit`}>
            Edit trip
          </Link>
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              const copy = duplicateTrip(trip.id);
              setDupNote(copy ? `Duplicated as ${copy.destination}` : "Could not duplicate.");
            }}
          >
            Duplicate
          </button>
          <button type="button" className="btn" onClick={copyShare}>
            {copied ? "Copied" : "Copy as text"}
          </button>
        </div>
      </div>
      {dupNote ? <p className="flash">{dupNote}</p> : null}
      <div className="progress-bar" aria-label={`${stats.percent} percent packed`}>
        <span style={{ width: `${stats.percent}%` }} />
      </div>
      <p className="meta">
        {stats.total === 0
          ? "0% — list is empty"
          : `${stats.packed} of ${stats.total} packed (${stats.percent}%)`}
      </p>
      <div className="actions" style={{ margin: "0.8rem 0 1rem" }}>
        <button type="button" className="btn ghost" onClick={() => applyTemplate(trip.id)}>
          Fill from {trip.kind} template
        </button>
        <button type="button" className="btn ghost" onClick={() => applyTemplate(trip.id, "flight")}>
          Add flight kit
        </button>
        <button type="button" className="btn ghost" onClick={() => applyTemplate(trip.id, "beach")}>
          Add beach kit
        </button>
        <button type="button" className="btn ghost" onClick={() => applyTemplate(trip.id, "weekend")}>
          Add weekend kit
        </button>
      </div>
      <form
        className="add-item"
        onSubmit={(event) => {
          event.preventDefault();
          addItem(trip.id, draft);
          setDraft({ name: "", category: draft.category, qty: 1, notes: "" });
        }}
      >
        <input
          className="name"
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          placeholder="Add item"
          aria-label="Item name"
        />
        <input
          type="number"
          min={1}
          value={draft.qty}
          onChange={(e) => setDraft({ ...draft, qty: Number(e.target.value) })}
          aria-label="Quantity"
        />
        <select
          value={draft.category}
          onChange={(e) => setDraft({ ...draft, category: e.target.value as ItemCategory })}
          aria-label="Category"
        >
          {ITEM_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input
          value={draft.notes}
          onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
          placeholder="Notes"
          aria-label="Notes"
        />
        <button type="submit" className="btn">
          Add
        </button>
      </form>
      <input
        className="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search this bag"
        aria-label="Search items"
      />
      <div className="filters">
        <button
          type="button"
          className={`chip ${category === "all" ? "on" : ""}`}
          onClick={() => setCategory("all")}
        >
          All categories
        </button>
        {ITEM_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${category === cat ? "on" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
        <button
          type="button"
          className={`chip ${packed === "open" ? "on" : ""}`}
          onClick={() => setPacked(packed === "open" ? "all" : "open")}
        >
          Still open
        </button>
        <button
          type="button"
          className={`chip ${packed === "packed" ? "on" : ""}`}
          onClick={() => setPacked(packed === "packed" ? "all" : "packed")}
        >
          Packed
        </button>
      </div>
      {tripItems.length === 0 ? (
        <EmptyState
          title="This trip has no items"
          body="Apply a weekend, flight, or beach template, or add rows with quantity and category."
        />
      ) : visible.length === 0 ? (
        <NothingMatches query={query || category} />
      ) : (
        ITEM_CATEGORIES.filter((cat) => grouped.has(cat)).map((cat) => (
          <section key={cat} className="category-block">
            <header>
              <h2>{cat}</h2>
              <span>
                {grouped.get(cat)!.filter((row) => row.packed).length}/{grouped.get(cat)!.length}
              </span>
            </header>
            {grouped.get(cat)!.map((item) => (
              <ItemRow key={item.id} item={item} />
            ))}
          </section>
        ))
      )}
      {tripItems.length > 0 ? (
        <pre className="share-preview">{shareTripAsText(trip, tripItems)}</pre>
      ) : null}
    </>
  );
}

function ItemRow({ item }: { item: PackItem }) {
  const { togglePacked, updateItem, removeItem } = useStore();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<ItemDraft>({
    name: item.name,
    category: item.category,
    qty: item.qty,
    notes: item.notes,
  });

  return (
    <article className={`item-row ${item.packed ? "packed" : ""}`}>
      <button
        type="button"
        className="check"
        aria-pressed={item.packed}
        aria-label={`Mark ${item.name} packed`}
        onClick={() => togglePacked(item.id)}
      />
      <div>
        {editing ? (
          <div className="item-edit" style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            <label>
              Name
              <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </label>
            <label>
              Qty
              <input
                type="number"
                min={1}
                value={draft.qty}
                onChange={(e) => setDraft({ ...draft, qty: Number(e.target.value) })}
              />
            </label>
            <label>
              Category
              <select
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value as ItemCategory })}
              >
                {ITEM_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Notes
              <input value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} />
            </label>
          </div>
        ) : (
          <>
            <h3>
              {item.qty}× {item.name}
            </h3>
            {item.notes ? <p className="meta">{item.notes}</p> : null}
          </>
        )}
      </div>
      <div className="item-side">
        {editing ? (
          <button
            type="button"
            className="btn compact"
            onClick={() => {
              updateItem(item.id, draft);
              setEditing(false);
            }}
          >
            Save
          </button>
        ) : (
          <button type="button" className="btn ghost compact" onClick={() => setEditing(true)}>
            Edit
          </button>
        )}
        <button type="button" className="btn danger compact" onClick={() => removeItem(item.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
