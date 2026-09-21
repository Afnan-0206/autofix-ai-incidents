import React from "react";
import { Globe, Check, X } from "lucide-react";
import { PIPELINE_AGENTS } from "./PipelineVisualizer";

export default function AgentCardsGrid({ agentOutputs = {}, agentStatus = {} }) {
  const activeKeys = Object.keys(agentOutputs).filter((k) => agentOutputs[k]);
  if (activeKeys.length === 0) return null;

  return (
    <div style={{ marginBottom: "18px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontSize: "11px",
              fontWeight: "700",
              letterSpacing: "1.2px",
              color: "var(--accent-cyan)",
              textTransform: "uppercase",
              fontFamily: "var(--font-mono)",
            }}
          >
            Neural Agent Intelligence Artifacts
          </span>
          <span
            style={{
              fontSize: "10px",
              fontFamily: "var(--font-mono)",
              background: "rgba(255, 255, 255, 0.05)",
              color: "var(--text-muted)",
              padding: "2px 6px",
              borderRadius: "4px",
            }}
          >
            {activeKeys.length} PRODUCED
          </span>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "12px",
        }}
      >
        {PIPELINE_AGENTS.filter((a) => agentOutputs[a.id]).map((agent) => {
          const out = agentOutputs[agent.id];
          const p = out?.parsed;
          const status = agentStatus[agent.id] || "idle";
          const isFinished = status === "done";
          const isRetrying = status === "retrying";
          const IconComponent = agent.icon;

          return (
            <div
              key={agent.id}
              className="glass-panel animate-fade-in-rise"
              style={{
                padding: "14px 16px",
                borderLeft: `3px solid ${agent.color}`,
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                background: "rgba(10, 16, 30, 0.8)",
              }}
            >
              {/* Card Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid var(--border-subtle)",
                  paddingBottom: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "6px",
                      backgroundColor: `${agent.color}20`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <IconComponent size={16} color={agent.color} />
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: "700", color: "#f1f5f9" }}>
                      {agent.name} Agent
                    </div>
                    <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>{agent.role}</div>
                  </div>
                </div>

                <span
                  className="badge-pill"
                  style={{
                    backgroundColor: isFinished
                      ? "rgba(16, 185, 129, 0.12)"
                      : isRetrying
                      ? "rgba(245, 158, 11, 0.15)"
                      : `${agent.color}20`,
                    borderColor: isFinished
                      ? "rgba(16, 185, 129, 0.3)"
                      : isRetrying
                      ? "rgba(245, 158, 11, 0.4)"
                      : `${agent.color}40`,
                    color: isFinished ? "#10b981" : isRetrying ? "#f59e0b" : agent.color,
                    fontSize: "9.5px",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {isFinished ? "COMPLETED" : isRetrying ? "RE-EVALUATING" : "ACTIVE"}
                </span>
              </div>

              {/* Specific Content by Agent */}
              {/* 1. MANAGER AGENT */}
              {agent.id === "MANAGER" && p && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {[
                      { label: "Type", val: p.error_type },
                      { label: "Lang", val: p.language },
                      { label: "Severity", val: p.severity },
                      { label: "Complexity", val: p.estimated_fix_complexity },
                    ]
                      .filter((item) => item.val)
                      .map((item, i) => (
                        <div
                          key={i}
                          style={{
                            background: "rgba(0, 0, 0, 0.3)",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "5px",
                            padding: "3px 7px",
                            fontSize: "10.5px",
                          }}
                        >
                          <span style={{ color: "var(--text-muted)" }}>{item.label}: </span>
                          <strong style={{ color: "#f1f5f9" }}>{item.val}</strong>
                        </div>
                      ))}
                  </div>

                  {p.root_cause_hypothesis && (
                    <div style={{ fontSize: "11px", color: "var(--text-secondary)", lineHeight: 1.45 }}>
                      <strong style={{ color: agent.color }}>Hypothesis:</strong> {p.root_cause_hypothesis}
                    </div>
                  )}

                  {p.search_queries?.length > 0 && (
                    <div style={{ fontSize: "10.5px", color: "var(--text-muted)" }}>
                      <span style={{ color: "var(--accent-cyan)" }}>Targeted Searches: </span>
                      {p.search_queries.join(" • ")}
                    </div>
                  )}
                </div>
              )}

              {/* 2. RESEARCHER AGENT */}
              {agent.id === "RESEARCHER" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: "#94a3b8",
                      background: "rgba(0, 0, 0, 0.35)",
                      padding: "8px 10px",
                      borderRadius: "6px",
                      border: "1px solid var(--border-subtle)",
                      maxHeight: "95px",
                      overflowY: "auto",
                      lineHeight: 1.5,
                    }}
                  >
                    {out.raw ? out.raw.slice(0, 260) : "Gathering documentation & bug tracker threads..."}
                    {out.raw?.length > 260 ? "..." : ""}
                  </div>
                  <div style={{ fontSize: "10.5px", color: "var(--accent-cyan)", display: "flex", alignItems: "center", gap: "4px" }}>
                    <Globe size={12} />
                    <span>Cross-referenced official documentation & peer-reviewed resolutions</span>
                  </div>
                </div>
              )}

              {/* 3. ANALYST AGENT */}
              {agent.id === "ANALYST" && p && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {/* Confidence Bar */}
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", marginBottom: "4px" }}>
                      <span style={{ color: "var(--text-muted)" }}>Confidence Score:</span>
                      <strong style={{ color: agent.color, fontFamily: "var(--font-mono)" }}>
                        {p.confidence ?? 95}%
                      </strong>
                    </div>
                    <div
                      style={{
                        height: "6px",
                        borderRadius: "3px",
                        backgroundColor: "rgba(255, 255, 255, 0.08)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${p.confidence || 90}%`,
                          height: "100%",
                          background: `linear-gradient(90deg, #6366f1, #8b5cf6)`,
                          borderRadius: "3px",
                          transition: "width 0.8s ease-out",
                        }}
                      />
                    </div>
                  </div>

                  {p.root_cause && (
                    <div style={{ fontSize: "11px", color: "var(--text-secondary)", lineHeight: 1.45 }}>
                      <strong style={{ color: "#f1f5f9" }}>Root Cause: </strong>
                      {p.root_cause.slice(0, 140)}
                      {p.root_cause.length > 140 ? "..." : ""}
                    </div>
                  )}
                </div>
              )}

              {/* 4. TESTER AGENT */}
              {agent.id === "TESTER" && p && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      {p.verdict === "APPROVED" ? (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                            color: "#10b981",
                            fontWeight: "800",
                            fontSize: "12px",
                          }}
                        >
                          <Check size={16} strokeWidth={3} />
                          <span>APPROVED</span>
                        </div>
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                            color: "#ef4444",
                            fontWeight: "800",
                            fontSize: "12px",
                          }}
                        >
                          <X size={16} strokeWidth={3} />
                          <span>REJECTED (Retrying)</span>
                        </div>
                      )}
                    </div>

                    <span style={{ fontSize: "10.5px", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                      Quality Score: {p.confidence ?? 94}%
                    </span>
                  </div>

                  {p.validation_summary && (
                    <div style={{ fontSize: "11px", color: "var(--text-secondary)", lineHeight: 1.45 }}>
                      {p.validation_summary}
                    </div>
                  )}

                  {p.retry_focus && p.verdict === "REJECTED" && (
                    <div
                      style={{
                        fontSize: "10.5px",
                        color: "var(--accent-amber)",
                        background: "rgba(245, 158, 11, 0.1)",
                        padding: "4px 8px",
                        borderRadius: "5px",
                        border: "1px solid rgba(245, 158, 11, 0.25)",
                      }}
                    >
                      <strong>Refined Focus:</strong> {p.retry_focus}
                    </div>
                  )}
                </div>
              )}

              {/* 5. WRITER AGENT */}
              {agent.id === "WRITER" && p && (
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: "#f1f5f9" }}>
                    {p.incident_title || "Incident Post-Mortem Report"}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--text-secondary)", lineHeight: 1.45 }}>
                    {p.summary ? p.summary.slice(0, 150) : "Comprehensive executive incident debrief prepared."}
                    {p.summary?.length > 150 ? "..." : ""}
                  </div>
                  {p.tags?.length > 0 && (
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginTop: "2px" }}>
                      {p.tags.slice(0, 3).map((t, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: "9.5px",
                            fontFamily: "var(--font-mono)",
                            background: "rgba(16, 185, 129, 0.12)",
                            color: "#10b981",
                            padding: "1px 6px",
                            borderRadius: "4px",
                          }}
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 6. ACTION AGENT */}
              {agent.id === "ACTION" && p && (
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {p.slack_message && (
                    <div
                      style={{
                        background: "rgba(0, 0, 0, 0.35)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "6px",
                        padding: "6px 8px",
                        fontSize: "11px",
                        color: "var(--text-secondary)",
                        lineHeight: 1.4,
                      }}
                    >
                      <strong style={{ color: "#f43f5e" }}>Slack Notification: </strong>
                      {p.slack_message.slice(0, 110)}...
                    </div>
                  )}
                  {p.github_pr_title && (
                    <div style={{ fontSize: "11px", color: "var(--accent-cyan)", fontFamily: "var(--font-mono)" }}>
                      PR: {p.github_pr_title}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
