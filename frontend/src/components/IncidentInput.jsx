import React from "react";
import {
  AlertOctagon,
  Play,
  RotateCcw,
  Radio,
  Trash2,
  CheckCircle,
} from "lucide-react";
import { INCIDENT_PRESETS } from "../data/incidentPresets";
import { playCyberClick } from "./SoundEffects";

export default function IncidentInput({
  errorInput,
  setErrorInput,
  selectedPresetId,
  setSelectedPresetId,
  onRun,
  onReset,
  isExecuting,
  isDone,
  isError,
  globalError,
  onSimulateWebhook,
}) {
  const handlePresetSelect = (presetId) => {
    playCyberClick();
    setSelectedPresetId(presetId);
    const found = INCIDENT_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setErrorInput(found.rawError);
    }
  };

  const handleClear = () => {
    playCyberClick();
    setErrorInput("");
    setSelectedPresetId("");
  };

  return (
    <div className="glass-panel" style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: "12px" }}>
      {/* Console Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "10px",
          borderBottom: "1px solid var(--border-subtle)",
          paddingBottom: "10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <AlertOctagon size={16} color="var(--accent-cyan)" />
          <span style={{ fontSize: "13px", fontWeight: "700", color: "#f1f5f9" }}>
            Incident Ingestion Console
          </span>
          <span
            style={{
              fontSize: "10px",
              fontFamily: "var(--font-mono)",
              background: "rgba(255, 255, 255, 0.05)",
              padding: "2px 6px",
              borderRadius: "4px",
              color: "var(--text-muted)",
            }}
          >
            RAW_LOG_INPUT
          </span>
        </div>

        {/* Preset Selector */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <select
            value={selectedPresetId}
            onChange={(e) => handlePresetSelect(e.target.value)}
            disabled={isExecuting}
            style={{
              background: "rgba(10, 16, 30, 0.95)",
              border: "1px solid rgba(6, 182, 212, 0.3)",
              color: "var(--accent-cyan)",
              fontSize: "12px",
              fontWeight: "600",
              padding: "5px 10px",
              borderRadius: "8px",
              outline: "none",
              cursor: isExecuting ? "not-allowed" : "pointer",
              fontFamily: "var(--font-sans)",
            }}
          >
            <option value="">-- Load Production Incident Scenario ({INCIDENT_PRESETS.length} presets) --</option>
            {INCIDENT_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                [{p.severity}] {p.label}
              </option>
            ))}
          </select>

          {/* Simulate Webhook Trigger */}
          <button
            type="button"
            onClick={() => {
              playCyberClick();
              onSimulateWebhook();
            }}
            disabled={isExecuting}
            title="Simulate incoming alert webhook from Sentry / Datadog / PagerDuty"
            style={{
              background: "rgba(244, 63, 94, 0.12)",
              border: "1px solid rgba(244, 63, 94, 0.3)",
              color: "#f43f5e",
              borderRadius: "8px",
              padding: "5px 10px",
              cursor: isExecuting ? "not-allowed" : "pointer",
              fontSize: "11px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              transition: "all 0.2s",
            }}
          >
            <Radio size={13} />
            <span>Simulate Inbound Webhook</span>
          </button>

          {errorInput && (
            <button
              onClick={handleClear}
              disabled={isExecuting}
              title="Clear input"
              style={{
                background: "transparent",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                padding: "4px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Textarea Input Console */}
      <div style={{ position: "relative" }}>
        <textarea
          value={errorInput}
          onChange={(e) => {
            setErrorInput(e.target.value);
            setSelectedPresetId("");
          }}
          disabled={isExecuting}
          placeholder={`Paste your production error logs, stack traces, Kubernetes pod events, or Sentry reports here...\n\nExample:\nTypeError: Cannot read properties of undefined (reading 'map')\n  at ProductCatalog.render (ProductCatalog.tsx:48:26)\n  Props received: { data: undefined }\n\nOr click the scenario dropdown above to load an enterprise incident.`}
          style={{
            width: "100%",
            height: "190px",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "10px",
            padding: "12px 14px",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            lineHeight: 1.6,
            color: "#38bdf8",
            outline: "none",
            resize: "vertical",
            transition: "border-color 0.2s",
            boxShadow: "inset 0 2px 6px rgba(0, 0, 0, 0.4)",
          }}
          onFocus={(e) => (e.target.style.borderColor = "rgba(6, 182, 212, 0.5)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.08)")}
        />

        {/* Character count / status pill */}
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            right: "12px",
            fontSize: "10px",
            fontFamily: "var(--font-mono)",
            color: "var(--text-muted)",
            background: "rgba(6, 9, 17, 0.85)",
            padding: "2px 8px",
            borderRadius: "4px",
            border: "1px solid var(--border-subtle)",
            pointerEvents: "none",
          }}
        >
          {errorInput.length > 0 ? `${errorInput.length} chars` : "Awaiting input..."}
        </div>
      </div>

      {/* Global Error Notice if any */}
      {globalError && (
        <div
          style={{
            background: "rgba(244, 63, 94, 0.12)",
            border: "1px solid rgba(244, 63, 94, 0.35)",
            borderRadius: "8px",
            padding: "10px 14px",
            fontSize: "12px",
            color: "#fda4af",
            lineHeight: 1.5,
          }}
        >
          <strong>Execution Notice:</strong> {globalError}
        </div>
      )}

      {/* Trigger Button Bar */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={isDone || isError ? onReset : onRun}
          disabled={isExecuting || (!errorInput.trim() && !isDone && !isError)}
          style={{
            flex: 1,
            padding: "13px 20px",
            borderRadius: "10px",
            border: "none",
            cursor:
              isExecuting || (!errorInput.trim() && !isDone && !isError)
                ? "not-allowed"
                : "pointer",
            background: isDone
              ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
              : isError
              ? "linear-gradient(135deg, #f43f5e 0%, #be123c 100%)"
              : "linear-gradient(135deg, #06b6d4 0%, #6366f1 60%, #8b5cf6 100%)",
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "9px",
            boxShadow:
              isExecuting || (!errorInput.trim() && !isDone && !isError)
                ? "none"
                : isDone
                ? "0 4px 20px rgba(16, 185, 129, 0.4)"
                : "0 4px 20px rgba(6, 182, 212, 0.4)",
            opacity: !errorInput.trim() && !isDone && !isError ? 0.45 : 1,
            transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {isExecuting ? (
            <>
              <Radio size={17} className="animate-spin" style={{ animation: "radarSweep 1.5s linear infinite" }} />
              <span>Neural Agents Diagnosing & Resolving Incident...</span>
            </>
          ) : isDone ? (
            <>
              <CheckCircle size={17} />
              <span>Incident Resolved — Run Another Scenario</span>
            </>
          ) : isError ? (
            <>
              <RotateCcw size={17} />
              <span>Retry Investigation</span>
            </>
          ) : (
            <>
              <Play size={17} fill="#ffffff" />
              <span>Dispatch AutoFix AI Pipeline</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
