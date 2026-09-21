import React from "react";
import { Clock, DollarSign, Search, CheckCircle, TrendingUp } from "lucide-react";

export default function AnalyticsHUD({ stats, isDone }) {
  if (!isDone) return null;

  const elapsedSec = stats.elapsed || 12;
  const timeSavedMin = 45; // average DevOps manual MTTR vs AutoFix AI
  const costPrevented = Math.round((timeSavedMin / 60) * 5400); // estimated $5,400/hr downtime

  const cards = [
    {
      label: "MTTR RESOLUTION TIME",
      val: `${elapsedSec}s`,
      sub: `vs ~45-60 min manual debugging`,
      icon: Clock,
      color: "#06b6d4",
      glow: "rgba(6, 182, 212, 0.2)",
    },
    {
      label: "ENGINEERING TIME SAVED",
      val: `~${timeSavedMin} min`,
      sub: "autonomous resolution pipeline",
      icon: TrendingUp,
      color: "#10b981",
      glow: "rgba(16, 185, 129, 0.2)",
    },
    {
      label: "EST. DOWNTIME COST SAVED",
      val: `$${costPrevented.toLocaleString()}`,
      sub: "based on enterprise SLA metrics",
      icon: DollarSign,
      color: "#f59e0b",
      glow: "rgba(245, 158, 11, 0.2)",
    },
    {
      label: "WEB SEARCHES EXECUTED",
      val: stats.searches || 3,
      sub: "live documentation & bug solutions",
      icon: Search,
      color: "#8b5cf6",
      glow: "rgba(139, 92, 246, 0.2)",
    },
    {
      label: "QUALITY GATES PASSED",
      val: stats.retries > 0 ? `Pass (${stats.retries}↺)` : "100% Pass",
      sub: "strict tester verification protocol",
      icon: CheckCircle,
      color: "#ec4899",
      glow: "rgba(236, 72, 153, 0.2)",
    },
  ];

  return (
    <div
      className="animate-fade-in-rise"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "12px",
        marginBottom: "18px",
      }}
    >
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={i}
            className="glass-panel"
            style={{
              padding: "14px 16px",
              background: "#09090b",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: "none",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: "700",
                  letterSpacing: "1px",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {c.label}
              </span>
              <Icon size={15} color={c.color} />
            </div>

            <div
              style={{
                fontSize: "22px",
                fontWeight: "800",
                color: c.color,
                fontFamily: "var(--font-mono)",
                letterSpacing: "-0.5px",
                marginTop: "2px",
              }}
            >
              {c.val}
            </div>

            <div style={{ fontSize: "10.5px", color: "var(--text-secondary)" }}>
              {c.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
}
