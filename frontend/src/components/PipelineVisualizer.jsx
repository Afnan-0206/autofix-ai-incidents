import React from "react";
import {
  Brain,
  Globe,
  BarChart3,
  CheckCircle2,
  FileText,
  Zap,
  RotateCcw,
  Check,
  Loader2,
} from "lucide-react";

export const PIPELINE_AGENTS = [
  {
    id: "MANAGER",
    name: "Manager",
    role: "Orchestration & Plan",
    color: "#6366f1",
    glowColor: "rgba(99, 102, 241, 0.4)",
    icon: Brain,
    desc: "Ingests raw error, classifies severity, builds investigation plan",
  },
  {
    id: "RESEARCHER",
    name: "Researcher",
    role: "Live Web Intelligence",
    color: "#06b6d4",
    glowColor: "rgba(6, 182, 212, 0.4)",
    icon: Globe,
    desc: "Searches live web for real GitHub, SO & documentation fixes",
  },
  {
    id: "ANALYST",
    name: "Analyst",
    role: "Root Cause & Patch",
    color: "#8b5cf6",
    glowColor: "rgba(139, 92, 246, 0.4)",
    icon: BarChart3,
    desc: "Cross-references evidence, determines root cause & writes code",
  },
  {
    id: "TESTER",
    name: "Tester",
    role: "Quality Gate",
    color: "#f59e0b",
    glowColor: "rgba(245, 158, 11, 0.4)",
    icon: CheckCircle2,
    desc: "Rigorous quality gate. Rejection triggers self-correction loop",
  },
  {
    id: "WRITER",
    name: "Writer",
    role: "Incident Post-Mortem",
    color: "#10b981",
    glowColor: "rgba(16, 185, 129, 0.4)",
    icon: FileText,
    desc: "Drafts comprehensive post-mortem report with prevention rules",
  },
  {
    id: "ACTION",
    name: "Action",
    role: "Dispatch & PR Creation",
    color: "#f43f5e",
    glowColor: "rgba(244, 63, 94, 0.4)",
    icon: Zap,
    desc: "Broadcasts to Slack channel and generates ready-to-merge PR",
  },
];

export default function PipelineVisualizer({
  agentStatus = {},
  retries = 0,
  activeAgentId = null,
  isExecuting = false,
  isDone = false,
}) {
  return (
    <div
      className="glass-panel"
      style={{
        padding: "18px 22px 20px",
        marginBottom: "18px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Accent Grid */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "250px",
          height: "100%",
          background: "radial-gradient(circle at 100% 0%, rgba(99, 102, 241, 0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Visualizer Top Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "18px",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
            Six-agent investigation workflow
          </span>

          {isExecuting && (
            <span
              className="badge-pill"
              style={{
                backgroundColor: "rgba(6, 182, 212, 0.12)",
                borderColor: "rgba(6, 182, 212, 0.3)",
                color: "#06b6d4",
                fontSize: "10px",
              }}
            >
              <Loader2 size={11} className="animate-spin" style={{ animation: "radarSweep 2s linear infinite" }} />
              PIPELINE ENGAGED
            </span>
          )}

          {isDone && (
            <span
              className="badge-pill"
              style={{
                backgroundColor: "rgba(16, 185, 129, 0.12)",
                borderColor: "rgba(16, 185, 129, 0.3)",
                color: "#10b981",
                fontSize: "10px",
              }}
            >
              <Check size={11} />
              DRAFT READY
            </span>
          )}
        </div>

        {/* Self-Correction Loop Counter */}
        {retries > 0 && (
          <div
            className="badge-pill"
            style={{
              backgroundColor: "rgba(245, 158, 11, 0.15)",
              borderColor: "rgba(245, 158, 11, 0.4)",
              color: "#f59e0b",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              animation: "fadeInRise 0.3s ease-out",
            }}
          >
            <RotateCcw size={12} />
            <span>Self-Correction Loop Triggered: {retries}×</span>
          </div>
        )}
      </div>

      {/* Nodes & Conduits Flow */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 100px), 1fr))",
          gap: "12px",
          position: "relative",
        }}
      >
        {PIPELINE_AGENTS.map((agent, index) => {
          const status = agentStatus[agent.id] || "idle";
          const isActive = status === "active" || status === "retrying";
          const isFinished = status === "done";
          const isRetrying = status === "retrying";
          const IconComponent = agent.icon;

          return (
            <div
              key={agent.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                position: "relative",
                zIndex: 2,
              }}
            >
              {/* Glowing Agent Circular Core */}
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: isFinished
                    ? "rgba(16, 185, 129, 0.12)"
                    : isActive
                    ? "rgba(255, 255, 255, 0.08)"
                    : "rgba(255, 255, 255, 0.03)",
                  border: `2px solid ${
                    isFinished
                      ? "#10b981"
                      : isActive
                      ? agent.color
                      : "rgba(255, 255, 255, 0.1)"
                  }`,
                  boxShadow: "none",
                  transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                  marginBottom: "8px",
                  position: "relative",
                }}
              >
                {/* Active Pulsing Ring (No Glow) */}
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      inset: "-4px",
                      borderRadius: "50%",
                      border: `1.5px solid ${agent.color}`,
                      animation: "agentCorePulse 1.5s infinite",
                    }}
                  />
                )}

                {/* Agent Icon or Check */}
                {isFinished ? (
                  <Check size={22} color="#10b981" strokeWidth={3} />
                ) : isRetrying ? (
                  <RotateCcw size={20} color="#f59e0b" className="animate-spin" />
                ) : (
                  <IconComponent
                    size={22}
                    color={isActive ? agent.color : "var(--text-muted)"}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />
                )}

                {/* Step Number Tag */}
                <div
                  style={{
                    position: "absolute",
                    top: "-5px",
                    left: "-5px",
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    backgroundColor: "#060911",
                    border: `1px solid ${isActive || isFinished ? agent.color : "rgba(255,255,255,0.15)"}`,
                    color: isActive || isFinished ? agent.color : "var(--text-muted)",
                    fontSize: "9px",
                    fontWeight: "800",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {index + 1}
                </div>
              </div>

              {/* Agent Title & Role */}
              <div style={{ marginTop: "2px" }}>
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: "700",
                    color: isFinished ? "#10b981" : isActive ? agent.color : "#f1f5f9",
                    letterSpacing: "-0.2px",
                  }}
                >
                  {agent.name}
                </div>
                <div
                  style={{
                    fontSize: "10px",
                    color: "var(--text-muted)",
                    lineHeight: 1.2,
                    marginTop: "2px",
                  }}
                >
                  {agent.role}
                </div>
              </div>

              {/* Status Chip */}
              <div style={{ marginTop: "6px" }}>
                {isFinished && (
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: "700",
                      color: "#10b981",
                      background: "rgba(16, 185, 129, 0.12)",
                      padding: "1px 6px",
                      borderRadius: "4px",
                    }}
                  >
                    PASSED
                  </span>
                )}
                {isRetrying && (
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: "700",
                      color: "#f59e0b",
                      background: "rgba(245, 158, 11, 0.15)",
                      padding: "1px 6px",
                      borderRadius: "4px",
                    }}
                  >
                    RETRYING
                  </span>
                )}
                {isActive && !isRetrying && (
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: "700",
                      color: agent.color,
                      background: `${agent.glowColor}`,
                      padding: "1px 6px",
                      borderRadius: "4px",
                    }}
                  >
                    WORKING
                  </span>
                )}
                {!isActive && !isFinished && (
                  <span
                    style={{
                      fontSize: "9px",
                      color: "rgba(255, 255, 255, 0.25)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    STANDBY
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Self-Correction Loop Pathway Callout */}
      <div
        style={{
          marginTop: "16px",
          padding: "8px 14px",
          borderRadius: "8px",
          background: "rgba(0, 0, 0, 0.25)",
          border: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "11px",
          color: "var(--text-secondary)",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <RotateCcw size={12} color="var(--accent-amber)" />
          <span>
            <strong>Self-Correction Mechanism:</strong> If Tester quality gate rejects proposed fix → Refined search query dispatched to Researcher → Re-analyzed → Re-validated.
          </span>
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--accent-cyan)" }}>
          MAX RETRIES: 2 · FAILSFE TOLERANCE: 0%
        </div>
      </div>
    </div>
  );
}
