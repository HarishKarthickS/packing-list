"use client";

import { useStore } from "@/data/store";
import { TEMPLATES } from "@/domain/templates";

export function TemplatesScreen() {
  const { trips, applyTemplate } = useStore();
  const target = trips[0];

  return (
    <>
      <p className="kicker">Starter kits</p>
      <h1>Templates by trip type</h1>
      <p className="lede">
        Weekend, flight, and beach kits generate categorized items. Applying a template skips names
        you already have on that trip.
      </p>
      <ul className="template-grid">
        {(Object.keys(TEMPLATES) as Array<keyof typeof TEMPLATES>).map((kind) => {
          const tpl = TEMPLATES[kind];
          return (
            <li key={kind} className="template-card">
              <p className="kicker">{kind}</p>
              <h2>{tpl.title}</h2>
              <p className="lede">{tpl.blurb}</p>
              <ul>
                {tpl.lines.slice(0, 6).map((line) => (
                  <li key={line.name}>
                    {line.qty}× {line.name}
                  </li>
                ))}
                <li>+{tpl.lines.length - 6} more</li>
              </ul>
              {target ? (
                <button
                  type="button"
                  className="btn"
                  onClick={() => applyTemplate(target.id, kind)}
                >
                  Add to {target.destination}
                </button>
              ) : (
                <p className="meta">Create a trip first, then generate from a template.</p>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
