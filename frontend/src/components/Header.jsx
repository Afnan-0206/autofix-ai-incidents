import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  Activity,
  Volume2,
  VolumeX,
  Settings,
  Cpu,
  ExternalLink,
} from "lucide-react";
import { isSoundEnabled, toggleSound, playCyberClick } from "./SoundEffects";

export default function Header({
  backendStatus,
  mode,
  onOpenSettings,
  activeAgentId,
  isExecuting,
}) {
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSoundToggle = () => {
    const next = toggleSound();
    setSoundOn(next);
  };

  const getStatusBadge = () => {
    if (backendStatus.status === "ok") {
      const provider = backendStatus.activeProvider
        ? backendStatus.activeProvider.toUpperCase()
        : "SIMULATION";
      return {
        bg: "rgba(16, 185, 129, 0.12)",
        border: "rgba(16, 185, 129, 0.3)",
        color: "#10b981",
        label: `BACKEND ONLINE [${provider}]`,
        dot: "#10b981",
      };
    }
    return {
      bg: "rgba(245, 158, 11, 0.12)",
      border: "rgba(245, 158, 11, 0.3)",
      color: "#f59e0b",
      label: "AUTONOMOUS SIMULATION ACTIVE",
      dot: "#f59e0b",
    };
  };

  const status = getStatusBadge();

  return (
    <header className="glass-panel" style={{ padding: "14px 22px", marginBottom: "18px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        {/* Brand & Identity */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #06b6d4 0%, #6366f1 50%, #8b5cf6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <ShieldAlert size={24} color="#ffffff" />
            {isExecuting && (
              <span
                style={{
                  position: "absolute",
                  top: "-2px",
                  right: "-2px",
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "#06b6d4",
                  animation: "agentCorePulse 1.2s infinite",
                }}
              />
            )}
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <h1
                style={{
                  fontSize: "20px",
                  fontWeight: "800",
                  letterSpacing: "-0.5px",
                  background: "linear-gradient(90deg, #ffffff, #cbd5e1)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  margin: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                AutoFix AI
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: "700",
                    color: "#06b6d4",
                    background: "rgba(6, 182, 212, 0.12)",
                    border: "1px solid rgba(6, 182, 212, 0.3)",
                    padding: "2px 7px",
                    borderRadius: "6px",
                    WebkitTextFillColor: "#06b6d4",
                  }}
                >
                  v2.5 PRO
                </span>
              </h1>
            </div>
            <p
              style={{
                fontSize: "12px",
                color: "var(--text-secondary)",
                margin: "2px 0 0 0",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>Autonomous DevOps Incident Command Center</span>
              <span style={{ color: "var(--border-subtle)" }}>•</span>
              <span style={{ color: "var(--accent-cyan)", display: "flex", alignItems: "center", gap: "4px" }}>
                <Cpu size={12} /> 6 Specialized Neural Agents
              </span>
            </p>
          </div>
        </div>

        {/* Telemetry & Control Bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          {/* Live UTC Clock */}
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11.5px",
              color: "var(--text-muted)",
              background: "rgba(0, 0, 0, 0.3)",
              padding: "5px 10px",
              borderRadius: "8px",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Activity size={13} color="#06b6d4" />
            <span>UTC {timeStr}</span>
          </div>

          {/* Backend / Engine Status Badge */}
          <div
            className="badge-pill"
            style={{
              backgroundColor: status.bg,
              borderColor: status.border,
              color: status.color,
              fontFamily: "var(--font-mono)",
              fontSize: "10.5px",
              padding: "5px 11px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: status.dot,
                display: "inline-block",
              }}
            />
            {status.label}
          </div>

          {/* Sound Synthesizer Toggle */}
          <button
            onClick={handleSoundToggle}
            title={soundOn ? "Mute audio synthesizer feedback" : "Enable cybernetic audio feedback"}
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid var(--border-subtle)",
              color: soundOn ? "var(--accent-cyan)" : "var(--text-muted)",
              borderRadius: "8px",
              padding: "6px 10px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "12px",
              transition: "all 0.2s",
            }}
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span style={{ fontSize: "11px", fontWeight: "600" }}>{soundOn ? "SFX" : "MUTED"}</span>
          </button>

          {/* Configuration / Settings Button */}
          <button
            onClick={() => {
              playCyberClick();
              onOpenSettings();
            }}
            title="Configure AI API Keys & Webhooks"
            style={{
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(6, 182, 212, 0.15))",
              border: "1px solid rgba(99, 102, 241, 0.3)",
              color: "#f1f5f9",
              borderRadius: "8px",
              padding: "6px 12px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: "600",
              transition: "all 0.2s",
            }}
          >
            <Settings size={14} color="#06b6d4" />
            <span>Settings</span>
          </button>

          {/* Vercel Live Demo Link */}
          <a
            href="https://autofix-ten-zeta.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            title="Open Live Production Deployment on Vercel"
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#f4f4f5",
              borderRadius: "8px",
              padding: "6px 11px",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "12px",
              fontWeight: "600",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
          >
            <ExternalLink size={13} color="#38bdf8" />
            <span>Live App</span>
          </a>
        </div>
      </div>
    </header>
  );
}
