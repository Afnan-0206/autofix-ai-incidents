import React, { useState } from "react";
import { Copy, Check, Download, FileDiff, Split, Columns } from "lucide-react";
import { playCyberClick } from "./SoundEffects";

export default function CodeDiffViewer({
  faultyCode = "",
  fixedCode = "",
  filename = "solution-fix.patch",
}) {
  const [viewMode, setViewMode] = useState("side-by-side"); // "side-by-side" | "unified"
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedDiff, setCopiedDiff] = useState(false);

  // Generate unified git diff string
  const generateGitDiff = () => {
    const faultyLines = faultyCode.split("\n");
    const fixedLines = fixedCode.split("\n");

    let diffText = `--- a/${filename.replace(".patch", ".orig")}\n+++ b/${filename.replace(".patch", "")}\n@@ -1,${faultyLines.length} +1,${fixedLines.length} @@\n`;

    faultyLines.forEach((line) => {
      diffText += `-${line}\n`;
    });
    fixedLines.forEach((line) => {
      diffText += `+${line}\n`;
    });

    return diffText;
  };

  const handleCopyCode = () => {
    playCyberClick();
    navigator.clipboard.writeText(fixedCode).then(() => {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    });
  };

  const handleCopyDiff = () => {
    playCyberClick();
    const diff = generateGitDiff();
    navigator.clipboard.writeText(diff).then(() => {
      setCopiedDiff(true);
      setTimeout(() => setCopiedDiff(false), 2000);
    });
  };

  const handleDownloadPatch = () => {
    playCyberClick();
    const diff = generateGitDiff();
    const blob = new Blob([diff], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename.endsWith(".patch") ? filename : `${filename}.patch`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const faultyLines = faultyCode.split("\n");
  const fixedLines = fixedCode.split("\n");

  return (
    <div
      style={{
        borderRadius: "10px",
        overflow: "hidden",
        border: "1px solid var(--border-subtle)",
        backgroundColor: "rgba(5, 8, 16, 0.95)",
      }}
    >
      {/* Code Header Bar */}
      <div
        style={{
          padding: "10px 14px",
          background: "rgba(0, 0, 0, 0.5)",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <FileDiff size={15} color="var(--accent-cyan)" />
          <span style={{ fontSize: "12px", fontWeight: "700", fontFamily: "var(--font-mono)", color: "#f1f5f9" }}>
            Candidate code diff
          </span>
          <span
            style={{
              fontSize: "10px",
              background: "rgba(6, 182, 212, 0.15)",
              color: "var(--accent-cyan)",
              padding: "1px 6px",
              borderRadius: "4px",
              fontFamily: "var(--font-mono)",
            }}
          >
            NOT EXECUTED
          </span>
        </div>

        {/* Action Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          {/* View Mode Toggle */}
          <div
            style={{
              display: "flex",
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "6px",
              padding: "2px",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <button
              onClick={() => {
                playCyberClick();
                setViewMode("side-by-side");
              }}
              title="Side-by-side split view"
              style={{
                background: viewMode === "side-by-side" ? "rgba(6, 182, 212, 0.25)" : "transparent",
                border: "none",
                color: viewMode === "side-by-side" ? "var(--accent-cyan)" : "var(--text-muted)",
                padding: "3px 8px",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "11px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <Columns size={12} />
              <span>Split</span>
            </button>
            <button
              onClick={() => {
                playCyberClick();
                setViewMode("unified");
              }}
              title="Unified diff view"
              style={{
                background: viewMode === "unified" ? "rgba(6, 182, 212, 0.25)" : "transparent",
                border: "none",
                color: viewMode === "unified" ? "var(--accent-cyan)" : "var(--text-muted)",
                padding: "3px 8px",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "11px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <Split size={12} />
              <span>Unified</span>
            </button>
          </div>

          {/* Copy Code */}
          <button
            onClick={handleCopyCode}
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "6px",
              padding: "4px 9px",
              color: copiedCode ? "#10b981" : "var(--text-secondary)",
              fontSize: "11px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            {copiedCode ? <Check size={12} /> : <Copy size={12} />}
            <span>{copiedCode ? "Copied" : "Copy Code"}</span>
          </button>

          {/* Copy Patch Diff */}
          <button
            onClick={handleCopyDiff}
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "6px",
              padding: "4px 9px",
              color: copiedDiff ? "#10b981" : "var(--text-secondary)",
              fontSize: "11px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            {copiedDiff ? <Check size={12} /> : <FileDiff size={12} />}
            <span>{copiedDiff ? "Diff Copied" : "Copy Git Diff"}</span>
          </button>

          {/* Download Patch File */}
          <button
            onClick={handleDownloadPatch}
            title="Download formatted .patch file ready to apply with 'git apply'"
            style={{
              background: "linear-gradient(135deg, rgba(6, 182, 212, 0.18), rgba(99, 102, 241, 0.18))",
              border: "1px solid rgba(6, 182, 212, 0.4)",
              borderRadius: "6px",
              padding: "4px 10px",
              color: "#38bdf8",
              fontSize: "11px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <Download size={12} />
            <span>Download .patch</span>
          </button>
        </div>
      </div>

      {/* Code Display Area */}
      {viewMode === "side-by-side" ? (
        <div className="candidate-code-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", borderTop: "1px solid var(--border-subtle)" }}>
          {/* Left: Faulty Code */}
          <div style={{ borderRight: "1px solid var(--border-subtle)", overflowX: "auto" }}>
            <div
              style={{
                padding: "5px 12px",
                background: "rgba(244, 63, 94, 0.12)",
                borderBottom: "1px solid rgba(244, 63, 94, 0.2)",
                fontSize: "11px",
                fontWeight: "700",
                color: "#f43f5e",
                fontFamily: "var(--font-mono)",
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <span>ORIGINAL FAULTY IMPLEMENTATION (WITH DEFECT)</span>
            </div>
            <div style={{ padding: "10px 0", fontFamily: "var(--font-mono)", fontSize: "11.5px", lineHeight: 1.6 }}>
              {faultyLines.map((line, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    padding: "1px 12px",
                    backgroundColor: line.includes("BUG") || line.includes("CRITICAL") ? "rgba(244, 63, 94, 0.15)" : "transparent",
                    color: line.includes("BUG") || line.includes("CRITICAL") ? "#fda4af" : "#94a3b8",
                  }}
                >
                  <span style={{ width: "32px", color: "rgba(255, 255, 255, 0.2)", userSelect: "none" }}>
                    {idx + 1}
                  </span>
                  <span style={{ whiteSpace: "pre", flex: 1 }}>{line}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Fixed Code */}
          <div style={{ overflowX: "auto" }}>
            <div
              style={{
                padding: "5px 12px",
                background: "rgba(16, 185, 129, 0.12)",
                borderBottom: "1px solid rgba(16, 185, 129, 0.2)",
                fontSize: "11px",
                fontWeight: "700",
                color: "#10b981",
                fontFamily: "var(--font-mono)",
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <span>PROPOSED CORRECTION (NOT EXECUTED)</span>
            </div>
            <div style={{ padding: "10px 0", fontFamily: "var(--font-mono)", fontSize: "11.5px", lineHeight: 1.6 }}>
              {fixedLines.map((line, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    padding: "1px 12px",
                    backgroundColor:
                      line.includes("SAFE") || line.includes("FIXED") || line.includes("GUARANTEED")
                        ? "rgba(16, 185, 129, 0.15)"
                        : "transparent",
                    color:
                      line.includes("SAFE") || line.includes("FIXED") || line.includes("GUARANTEED")
                        ? "#6ee7b7"
                        : "#e2e8f0",
                  }}
                >
                  <span style={{ width: "32px", color: "rgba(255, 255, 255, 0.2)", userSelect: "none" }}>
                    {idx + 1}
                  </span>
                  <span style={{ whiteSpace: "pre", flex: 1 }}>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Unified View */
        <div
          style={{
            padding: "10px 0",
            fontFamily: "var(--font-mono)",
            fontSize: "11.5px",
            lineHeight: 1.6,
            overflowX: "auto",
          }}
        >
          {faultyLines.map((line, i) => (
            <div key={`rem-${i}`} className="diff-removed" style={{ padding: "1px 14px", display: "flex" }}>
              <span style={{ width: "24px", opacity: 0.6, userSelect: "none" }}>-</span>
              <span style={{ whiteSpace: "pre" }}>{line}</span>
            </div>
          ))}
          {fixedLines.map((line, i) => (
            <div key={`add-${i}`} className="diff-added" style={{ padding: "1px 14px", display: "flex" }}>
              <span style={{ width: "24px", opacity: 0.6, userSelect: "none" }}>+</span>
              <span style={{ whiteSpace: "pre" }}>{line}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
