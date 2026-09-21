import React, { useState, useRef, useEffect } from "react";
import { Terminal, Search, Copy, Check, ArrowDown } from "lucide-react";
import { PIPELINE_AGENTS } from "./PipelineVisualizer";
import { playCyberClick } from "./SoundEffects";

export default function AgentActivityStream({ logs = [], isExecuting = false }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterAgent, setFilterAgent] = useState("ALL");
  const [autoScroll, setAutoScroll] = useState(true);
  const [copied, setCopied] = useState(false);
  const logContainerRef = useRef(null);

  // Auto-scroll to bottom on new logs if enabled
  useEffect(() => {
    if (autoScroll && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  const handleCopyLogs = () => {
    playCyberClick();
    const formatted = logs
      .map((l) => `[${l.ts}] [${l.agentId}] (${l.type.toUpperCase()}) ${l.message}`)
      .join("\n");
    navigator.clipboard.writeText(formatted).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const filteredLogs = logs.filter((log) => {
    const matchesAgent = filterAgent === "ALL" || log.agentId === filterAgent;
    const matchesSearch =
      !searchTerm ||
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.agentId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesAgent && matchesSearch;
  });

  const getAgentColor = (agentId) => {
    const found = PIPELINE_AGENTS.find((a) => a.id === agentId);
    return found ? found.color : "#94a3b8";
  };

  const getTypeStyle = (type) => {
    switch (type) {
      case "success":
        return { color: "#34d399", prefix: "✓" };
      case "error":
        return { color: "#f87171", prefix: "✗" };
      case "warn":
        return { color: "#fbbf24", prefix: "↺" };
      default:
        return { color: "#cbd5e1", prefix: "›" };
    }
  };

  return (
    <div
      className="glass-panel"
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: "330px",
        overflow: "hidden",
      }}
    >
      {/* Terminal Title Bar */}
      <div
        style={{
          padding: "10px 14px",
          background: "rgba(0, 0, 0, 0.4)",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {/* Terminal dots */}
          <div style={{ display: "flex", gap: "5px" }}>
            <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#ef4444" }} />
            <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#f59e0b" }} />
            <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#10b981" }} />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginLeft: "4px" }}>
            <Terminal size={14} color="var(--accent-cyan)" />
            <span style={{ fontSize: "12px", fontWeight: "700", fontFamily: "var(--font-mono)", color: "#f1f5f9" }}>
              Agent Telemetry Stream
            </span>
          </div>

          <span
            style={{
              fontSize: "10px",
              fontFamily: "var(--font-mono)",
              color: "var(--accent-cyan)",
              background: "rgba(6, 182, 212, 0.12)",
              padding: "1px 6px",
              borderRadius: "4px",
            }}
          >
            {logs.length} EVENTS
          </span>
        </div>

        {/* Toolbar: Search, Filter, Auto-scroll, Copy */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {/* Search filter input */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "6px",
              padding: "2px 6px",
            }}
          >
            <Search size={11} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Filter logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "#f1f5f9",
                width: "90px",
              }}
            />
          </div>

          {/* Auto-scroll toggle */}
          <button
            onClick={() => setAutoScroll((p) => !p)}
            title={autoScroll ? "Pause auto-scroll" : "Enable auto-scroll"}
            style={{
              background: autoScroll ? "rgba(6, 182, 212, 0.15)" : "rgba(255, 255, 255, 0.04)",
              border: `1px solid ${autoScroll ? "var(--accent-cyan)" : "var(--border-subtle)"}`,
              borderRadius: "6px",
              padding: "3px 8px",
              cursor: "pointer",
              color: autoScroll ? "var(--accent-cyan)" : "var(--text-muted)",
              display: "flex",
              alignItems: "center",
              gap: "3px",
              fontSize: "11px",
            }}
          >
            <ArrowDown size={12} />
            <span>{autoScroll ? "Live" : "Paused"}</span>
          </button>

          {/* Copy logs */}
          <button
            onClick={handleCopyLogs}
            title="Copy entire log output"
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "6px",
              padding: "3px 8px",
              cursor: "pointer",
              color: copied ? "#10b981" : "var(--text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "11px",
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      {/* Agent Filter Chips */}
      <div
        style={{
          display: "flex",
          gap: "4px",
          padding: "6px 12px",
          background: "rgba(0, 0, 0, 0.2)",
          borderBottom: "1px solid var(--border-subtle)",
          overflowX: "auto",
        }}
      >
        <button
          onClick={() => {
            playCyberClick();
            setFilterAgent("ALL");
          }}
          style={{
            background: filterAgent === "ALL" ? "rgba(6, 182, 212, 0.2)" : "transparent",
            border: `1px solid ${filterAgent === "ALL" ? "var(--accent-cyan)" : "transparent"}`,
            color: filterAgent === "ALL" ? "var(--accent-cyan)" : "var(--text-muted)",
            fontSize: "10px",
            fontWeight: "700",
            padding: "2px 8px",
            borderRadius: "4px",
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
          }}
        >
          ALL
        </button>

        {PIPELINE_AGENTS.map((a) => (
          <button
            key={a.id}
            onClick={() => {
              playCyberClick();
              setFilterAgent(a.id);
            }}
            style={{
              background: filterAgent === a.id ? `${a.color}25` : "transparent",
              border: `1px solid ${filterAgent === a.id ? a.color : "transparent"}`,
              color: filterAgent === a.id ? a.color : "var(--text-muted)",
              fontSize: "10px",
              fontWeight: "600",
              padding: "2px 8px",
              borderRadius: "4px",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
            }}
          >
            {a.name}
          </button>
        ))}
      </div>

      {/* Terminal Stream Body */}
      <div
        ref={logContainerRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "10px 14px",
          backgroundColor: "rgba(3, 6, 12, 0.9)",
          fontFamily: "var(--font-mono)",
          fontSize: "11.5px",
          lineHeight: 1.6,
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        {filteredLogs.length === 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              minHeight: "180px",
              color: "var(--text-muted)",
              gap: "8px",
            }}
          >
            <Terminal size={28} color="rgba(255, 255, 255, 0.15)" />
            <span style={{ fontSize: "12px" }}>Awaiting incident dispatch... Select scenario & run.</span>
          </div>
        ) : (
          filteredLogs.map((log) => {
            const agentColor = getAgentColor(log.agentId);
            const typeStyle = getTypeStyle(log.type);

            return (
              <div
                key={log.id}
                className="animate-fade-in-rise"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                  wordBreak: "break-word",
                }}
              >
                {/* Timestamp */}
                <span
                  style={{
                    color: "rgba(255, 255, 255, 0.25)",
                    fontSize: "10.5px",
                    flexShrink: 0,
                  }}
                >
                  {log.ts}
                </span>

                {/* Agent Tag */}
                <span
                  style={{
                    fontSize: "9.5px",
                    fontWeight: "800",
                    padding: "1px 5px",
                    borderRadius: "4px",
                    backgroundColor: `${agentColor}18`,
                    color: agentColor,
                    border: `1px solid ${agentColor}35`,
                    flexShrink: 0,
                  }}
                >
                  {log.agentId}
                </span>

                {/* Message with type prefix */}
                <span style={{ color: typeStyle.color, flex: 1 }}>
                  <span style={{ marginRight: "4px", opacity: 0.8 }}>{typeStyle.prefix}</span>
                  {log.message}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
