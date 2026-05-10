"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/data/store";
import { EmptyState } from "@/ui/Status";
import { TripForm } from "@/ui/TripForm";

export default function EditTripPage() {
  const params = useParams<{ id: string }>();
  const { trips, ready } = useStore();
  const trip = trips.find((row) => row.id === params.id);
  if (!ready) return null;
  if (!trip) {
    return (
      <EmptyState
        title="Cannot edit a missing trip"
        body="That id is not in this browser’s packing data."
        action={
          <Link href="/" className="btn">
            All trips
          </Link>
        }
      />
    );
  }
  return (
    <>
      <p className="kicker">Itinerary</p>
      <h1>Edit {trip.destination}</h1>
      <TripForm trip={trip} />
    </>
  );
}
