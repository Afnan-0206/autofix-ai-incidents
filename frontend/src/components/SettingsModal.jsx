import React from "react";
import { X, Key, Cpu, Sparkles } from "lucide-react";
import { playCyberClick } from "./SoundEffects";

export default function SettingsModal({
  isOpen,
  onClose,
  backendStatus,
  mode,
  setMode,
}) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(3, 6, 12, 0.8)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: "20px",
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel animate-fade-in-rise"
        style={{
          width: "100%",
          maxWidth: "560px",
          background: "rgba(10, 16, 30, 0.95)",
          border: "1px solid rgba(6, 182, 212, 0.3)",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(6, 182, 212, 0.15)",
          overflow: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 20px",
            background: "linear-gradient(90deg, #090e1a 0%, #0d1527 100%)",
            borderBottom: "1px solid var(--border-subtle)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Key size={16} color="var(--accent-cyan)" />
            <h3 style={{ fontSize: "14px", fontWeight: "700", color: "#f1f5f9", margin: 0 }}>
              System Configuration & AI Providers
            </h3>
          </div>
          <button
            onClick={() => {
              playCyberClick();
              onClose();
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-muted)",
              cursor: "pointer",
              padding: "4px",
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Execution Engine Selector */}
          <div>
            <label
              style={{
                fontSize: "11px",
                fontWeight: "700",
                color: "var(--accent-cyan)",
                letterSpacing: "1px",
                textTransform: "uppercase",
                fontFamily: "var(--font-mono)",
                display: "block",
                marginBottom: "8px",
              }}
            >
              EXECUTION PIPELINE MODE
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button
                onClick={() => {
                  playCyberClick();
                  setMode("simulation");
                }}
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  background:
                    mode === "simulation"
                      ? "rgba(6, 182, 212, 0.15)"
                      : "rgba(255, 255, 255, 0.03)",
                  border: `1.5px solid ${
                    mode === "simulation" ? "var(--accent-cyan)" : "var(--border-subtle)"
                  }`,
                  color: mode === "simulation" ? "var(--accent-cyan)" : "var(--text-secondary)",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: "12.5px", fontWeight: "700", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Cpu size={14} />
                  <span>Autonomous Simulation</span>
                </div>
                <div style={{ fontSize: "10.5px", color: "var(--text-muted)", marginTop: "4px" }}>
                  High-speed offline engine with 8 realistic enterprise scenarios. Instant demo with zero API keys required.
                </div>
              </button>

              <button
                onClick={() => {
                  playCyberClick();
                  setMode("live");
                }}
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  background:
                    mode === "live"
                      ? "rgba(99, 102, 241, 0.15)"
                      : "rgba(255, 255, 255, 0.03)",
                  border: `1.5px solid ${
                    mode === "live" ? "var(--accent-indigo)" : "var(--border-subtle)"
                  }`,
                  color: mode === "live" ? "var(--accent-indigo)" : "var(--text-secondary)",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: "12.5px", fontWeight: "700", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Sparkles size={14} />
                  <span>Live AI Backend</span>
                </div>
                <div style={{ fontSize: "10.5px", color: "var(--text-muted)", marginTop: "4px" }}>
                  Dispatches live LLM completions via Groq (Llama 3.3), Anthropic Claude, OpenAI, or Gemini.
                </div>
              </button>
            </div>
          </div>

          {/* Backend Status & Available Providers */}
          <div
            style={{
              background: "rgba(0, 0, 0, 0.35)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "8px",
              padding: "12px 14px",
              fontSize: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ fontWeight: "700", color: "#f1f5f9" }}>Backend Server Status:</span>
              <span
                style={{
                  color: backendStatus.status === "ok" ? "#10b981" : "#f59e0b",
                  fontFamily: "var(--font-mono)",
                  fontWeight: "700",
                }}
              >
                {backendStatus.status === "ok" ? "ONLINE (Port 3001)" : "NOT CONNECTED"}
              </span>
            </div>

            <div style={{ fontSize: "11px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
              To connect your live keys, create or edit{" "}
              <code style={{ color: "var(--accent-cyan)", background: "rgba(0,0,0,0.4)", padding: "1px 5px", borderRadius: "3px" }}>
                backend/.env
              </code>{" "}
              with any of:
              <ul style={{ marginTop: "4px", paddingLeft: "18px" }}>
                <li><code>GROQ_API_KEY</code> (Recommended - Ultra fast Llama 3.3)</li>
                <li><code>ANTHROPIC_API_KEY</code> (Claude Sonnet)</li>
                <li><code>OPENAI_API_KEY</code> (GPT-4o)</li>
                <li><code>GEMINI_API_KEY</code> (Gemini 1.5 Flash)</li>
                <li><code>SLACK_WEBHOOK_URL</code> (Team alert channels)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "12px 20px",
            background: "rgba(0, 0, 0, 0.4)",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <button
            onClick={() => {
              playCyberClick();
              onClose();
            }}
            style={{
              background: "linear-gradient(135deg, #06b6d4, #6366f1)",
              border: "none",
              borderRadius: "6px",
              padding: "7px 16px",
              fontSize: "12px",
              fontWeight: "700",
              color: "#ffffff",
              cursor: "pointer",
            }}
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
