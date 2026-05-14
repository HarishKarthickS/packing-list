import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty-card">
      <p className="kicker">Missing page</p>
      <h1>That route is not on the itinerary</h1>
      <p className="lede">The trip or screen you asked for does not exist in this app.</p>
      <Link href="/" className="btn">
        Back to trips
      </Link>
    </div>
  );
}
