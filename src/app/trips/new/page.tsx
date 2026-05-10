import { TripForm } from "@/ui/TripForm";

export default function NewTripPage() {
  return (
    <>
      <p className="kicker">Itinerary</p>
      <h1>New trip</h1>
      <p className="lede">Destination, date window, weather tag, and a trip type for templates.</p>
      <TripForm />
    </>
  );
}
