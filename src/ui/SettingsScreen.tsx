"use client";

import { useStore } from "@/data/store";
import { STORAGE_KEY } from "@/data/storage";

export function SettingsScreen() {
  const { reloadFromSeed, trips, items } = useStore();

  return (
    <>
      <p className="kicker">This browser</p>
      <h1>Settings</h1>
      <p className="lede">
        Kitbag keeps {trips.length} trips and {items.length} items in localStorage under{" "}
        <code>{STORAGE_KEY}</code>. There is no account and nothing is sent to a server.
      </p>
      <div className="empty-card">
        <h2>Restore seed trips</h2>
        <p className="lede">
          Replaces everything with Kochi (almost packed) and Gokarna (empty weekend template).
        </p>
        <button type="button" className="btn danger" onClick={reloadFromSeed}>
          Restore seed data
        </button>
      </div>
    </>
  );
}
