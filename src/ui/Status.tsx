"use client";

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="empty-card">
      <p className="kicker">Nothing packed here</p>
      <h2>{title}</h2>
      <p className="lede">{body}</p>
      {action}
    </div>
  );
}

export function NothingMatches({ query }: { query: string }) {
  return (
    <div className="empty-card">
      <p className="kicker">No matches</p>
      <h2>Nothing matches “{query}”</h2>
      <p className="lede">Try another item name, destination, or category word.</p>
    </div>
  );
}

export function ErrorBanner({
  message,
  onDismiss,
  onReset,
}: {
  message: string;
  onDismiss: () => void;
  onReset: () => void;
}) {
  return (
    <div className="error-banner" role="alert">
      <div>
        <strong>Couldn’t use saved data.</strong>
        <p>{message}</p>
      </div>
      <div className="actions">
        <button type="button" className="btn ghost" onClick={onDismiss}>
          Dismiss
        </button>
        <button type="button" className="btn" onClick={onReset}>
          Restore seed trips
        </button>
      </div>
    </div>
  );
}

export function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="pulse-dot" />
      <p>Unfolding bags…</p>
    </div>
  );
}
