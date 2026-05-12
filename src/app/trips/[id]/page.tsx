"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/data/store";
import { EmptyState } from "@/ui/Status";
import { TripScreen } from "@/ui/TripScreen";

export default function TripPage() {
  const params = useParams<{ id: string }>();
  const { trips, ready } = useStore();
  const trip = trips.find((row) => row.id === params.id);
  if (!ready) return null;
  if (!trip) {
    return (
      <EmptyState
        title="Trip not found"
        body="It may have been deleted, or the link is from another browser profile."
        action={
          <Link href="/" className="btn">
            All trips
          </Link>
        }
      />
    );
  }
  return <TripScreen trip={trip} />;
}
