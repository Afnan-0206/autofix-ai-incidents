import React from "react";

export default function EvidenceList({ evidence = [], compact = false }) {
  return (
    <section aria-label="Research evidence" style={{ display: "grid", gap: "8px", fontSize: compact ? "11px" : "13px" }}>
      <strong>Research evidence</strong>
      {evidence.length === 0 && <p>No source evidence is available. Treat the proposed fix as an unverified hypothesis.</p>}
      {evidence.map((item, i) => (
        <div key={i} style={{ border: "1px solid var(--border-subtle)", borderRadius: "6px", padding: "10px", overflowWrap: "anywhere" }}>
          <strong style={{ display: "block" }}>
            {item.provenance === "live" ? "Live search snippet" : item.provenance === "fixture" ? "Offline demo fixture" : "No live source"}
          </strong>
          {item.url && /^https?:\/\//i.test(item.url) ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-cyan)", textDecoration: "underline" }}>{item.title}</a>
          ) : <span>{item.title}</span>}
          {item.retrievedAt && <div style={{ color: "var(--text-muted)" }}>Retrieved: {item.retrievedAt}</div>}
          {item.snippet && <p>{item.snippet}</p>}
          <div style={{ color: "var(--text-secondary)" }}>{item.limitation}</div>
        </div>
      ))}
    </section>
  );
}
