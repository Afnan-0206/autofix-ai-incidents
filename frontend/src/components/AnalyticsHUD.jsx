import React from "react";
import { Clock, Search, Repeat, ClipboardCheck } from "lucide-react";

function metricValue(value, suffix = "") {
  return Number.isFinite(value) && value >= 0 ? `${value}${suffix}` : "Not recorded";
}

export default function AnalyticsHUD({ stats = {}, isDone }) {
  if (!isDone) return null;

  const isLive = stats.runMode === "live";
  const modeLabel = isLive ? "Live-assisted run" : "Simulation run";
  const cards = [
    {
      label: "Pipeline duration",
      value: metricValue(stats.elapsed, " s"),
      description: "Elapsed investigation time in this app.",
      Icon: Clock,
    },
    {
      label: "Research queries",
      value: metricValue(stats.searches),
      description: "Queries planned across investigation passes, not verified sources.",
      Icon: Search,
    },
    {
      label: "Correction cycles",
      value: metricValue(stats.retries),
      description: "Retries recorded by the pipeline.",
      Icon: Repeat,
    },
    {
      label: "Fix status",
      value: "Suggested",
      description: "Review the candidate fix and run your own tests.",
      Icon: ClipboardCheck,
    },
  ];

  return (
    <section
      aria-label="Investigation summary"
      style={{
        marginBottom: "18px",
        border: "1px solid #d7d6d0",
        borderRadius: "12px",
        background: "#f6f5f0",
        color: "#24251f",
        padding: "18px",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", marginBottom: "14px" }}>
        <div>
          <h2 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: 750, letterSpacing: "-0.02em" }}>Investigation summary</h2>
          <p style={{ margin: 0, color: "#575b50", fontSize: "13px", lineHeight: 1.5 }}>
            The pipeline produced a draft resolution. No production change or downtime saving has been verified.
          </p>
        </div>
        <span style={{ color: "#58401a", background: "#f5e6c7", border: "1px solid #dbc99c", padding: "5px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: 650 }}>
          {modeLabel}
        </span>
      </div>
      <dl style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 170px), 1fr))", gap: "10px", margin: 0 }}>
        {cards.map(({ label, value, description, Icon }) => (
          <div key={label} style={{ minWidth: 0, background: "#fff", border: "1px solid #dddcd5", borderRadius: "8px", padding: "12px", display: "grid", gap: "4px" }}>
            <dt style={{ display: "flex", alignItems: "center", gap: "6px", color: "#575b50", fontSize: "12px", fontWeight: 650 }}>
              <Icon size={15} aria-hidden="true" style={{ color: "#72561b", flexShrink: 0 }} />
              {label}
            </dt>
            <dd style={{ margin: 0, fontWeight: 750, fontSize: "21px", lineHeight: 1.2, overflowWrap: "anywhere", fontVariantNumeric: "tabular-nums" }}>{value}</dd>
            <dd style={{ margin: 0, fontSize: "12px", lineHeight: 1.45, color: "#575b50" }}>{description}</dd>
          </div>
        ))}
      </dl>
      <p style={{ margin: "12px 0 0", color: "#575b50", fontSize: "12px", lineHeight: 1.5 }}>
        {isLive ? "Live-assisted reasoning may include fallback or example data. The tester output is a review aid, not an executed test result." : "Demo metrics describe the simulated workflow, not live research or remediation."}
      </p>
    </section>
  );
}
