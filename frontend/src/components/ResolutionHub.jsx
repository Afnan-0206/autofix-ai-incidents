import EvidenceList from "./EvidenceList";
import React, { useState } from "react";
import {
  CheckCircle,
  FileCode,
  ListOrdered,
  MessageSquare,
  GitPullRequest,
  Download,
  Copy,
  Check,
  Sparkles,
  Send,
  ShieldCheck,
} from "lucide-react";
import CodeDiffViewer from "./CodeDiffViewer";
import { playCyberClick, playSuccessChime } from "./SoundEffects";

export default function ResolutionHub({
  report,
  action,
  faultyCode = "",
  fixedCode = "",
  presetTitle = "",
  onSendSlack,
  onCreateGithubIssue,
}) {
  const [activeTab, setActiveTab] = useState("diff"); // "root" | "diff" | "steps" | "dispatch"
  const [completedSteps, setCompletedSteps] = useState({});
  const [copiedSlack, setCopiedSlack] = useState(false);
  const [copiedPR, setCopiedPR] = useState(false);
  const [slackSending, setSlackSending] = useState(false);
  const [slackSent, setSlackSent] = useState(false);

  if (!report) return null;

  const handleStepToggle = (index) => {
    playCyberClick();
    setCompletedSteps((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleCopySlack = () => {
    playCyberClick();
    if (action?.parsed?.slack_message) {
      navigator.clipboard.writeText(action.parsed.slack_message).then(() => {
        setCopiedSlack(true);
        setTimeout(() => setCopiedSlack(false), 2000);
      });
    }
  };

  const handleCopyPR = () => {
    playCyberClick();
    const prText = `Title: ${action?.parsed?.github_pr_title || ""}\n\n${action?.parsed?.github_pr_body || ""}`;
    navigator.clipboard.writeText(prText).then(() => {
      setCopiedPR(true);
      setTimeout(() => setCopiedPR(false), 2000);
    });
  };

  const handleExportMarkdown = () => {
    playCyberClick();
    const md = `# [AutoFix AI] Incident Post-Mortem: ${report.incident_title || presetTitle}
Date: ${new Date().toISOString()}
Severity: ${report.severity || "HIGH"}
Estimated Resolution Time: ${report.estimated_resolution_time || "< 2 min"}
Tags: ${(report.tags || []).join(", ")}

---

## Executive Summary
${report.summary || ""}

## Root Cause Analysis
${report.root_cause || ""}

## Solution Strategy
${report.solution || ""}

## Candidate Code Patch (not executed)
\`\`\`
${fixedCode || report.fixed_code || ""}
\`\`\`

## Research evidence
${(report.evidence || []).map(e => [
  "- Provenance: " + e.provenance + " | " + e.title,
  "  URL: " + (e.url || "No external URL"),
  "  Retrieved: " + (e.retrievedAt || "Not applicable"),
  "  Limitation: " + e.limitation,
  "  Snippet: " + (e.snippet || "None")
].join("\n")).join("\n") || "No source retrieved. Proposed fix remains unverified."}

## Prevention Guidelines
${(report.prevention_tips || []).map((t) => `- ${t}`).join("\n")}

## Team Communications
- Slack: ${action?.parsed?.slack_message || "N/A"}
- GitHub PR: ${action?.parsed?.github_pr_title || "N/A"}
`;
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `incident-post-mortem-${Date.now()}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDispatchSlack = async () => {
    if (!action?.parsed?.slack_message) return;
    setSlackSending(true);
    try {
      await onSendSlack(action.parsed.slack_message);
      setSlackSent(true);
      playSuccessChime();
      setTimeout(() => setSlackSent(false), 3000);
    } catch (_) {}
    setSlackSending(false);
  };

  const severityColor = {
    CRITICAL: "#ef4444",
    HIGH: "#f59e0b",
    MEDIUM: "#6366f1",
    LOW: "#10b981",
  }[report.severity] || "#6366f1";

  // Parse steps list
  const stepsList = Array.isArray(report.step_by_step)
    ? report.step_by_step
    : typeof report.solution === "string"
    ? report.solution.split("\n").filter((s) => s.trim().length > 0)
    : [
        "Review and test candidate patch on a separate branch",
        "Execute local unit and regression integration tests",
        "Deploy change via CI/CD canary deployment pipeline",
        "Verify telemetry metrics return to healthy baseline",
      ];

  return (
    <div
      className="glass-panel animate-fade-in-rise"
      style={{
        borderRadius: "14px",
        overflow: "hidden",
        border: "1px solid rgba(6, 182, 212, 0.3)",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(6, 182, 212, 0.15)",
        marginBottom: "20px",
      }}
    >
      {/* Top Banner */}
      <div
        style={{
          background: "linear-gradient(90deg, #090e1a 0%, #0d1527 100%)",
          borderBottom: "1px solid var(--border-subtle)",
          padding: "18px 22px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "14px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "10.5px",
                fontWeight: "700",
                letterSpacing: "1.2px",
                color: "var(--accent-cyan)",
                textTransform: "uppercase",
                fontFamily: "var(--font-mono)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                marginBottom: "4px",
              }}
            >
              <ShieldCheck size={14} />
              <span>DRAFT INCIDENT REPORT & PROPOSED FIX</span>
            </div>
            <h2
              style={{
                fontSize: "18px",
                fontWeight: "800",
                color: "#f1f5f9",
                letterSpacing: "-0.3px",
                margin: 0,
              }}
            >
              {report.incident_title || presetTitle || "Production Incident Resolution"}
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            {/* Severity Badge */}
            <span
              className="badge-pill"
              style={{
                backgroundColor: `${severityColor}20`,
                borderColor: `${severityColor}50`,
                color: severityColor,
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
              }}
            >
              SEV: {report.severity || "HIGH"}
            </span>

            {/* Time to fix */}
            <span
              className="badge-pill"
              style={{
                backgroundColor: "rgba(16, 185, 129, 0.15)",
                borderColor: "rgba(16, 185, 129, 0.4)",
                color: "#10b981",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
              }}
            >
              Suggested effort: {report.estimated_resolution_time || "not provided"}
            </span>

            {/* Export Markdown Button */}
            <button
              onClick={handleExportMarkdown}
              title="Download Incident Post-Mortem as Markdown"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "8px",
                padding: "6px 12px",
                color: "#f1f5f9",
                fontSize: "11px",
                fontWeight: "600",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                transition: "all 0.2s",
              }}
            >
              <Download size={13} color="var(--accent-cyan)" />
              <span>Export Post-Mortem (.md)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hub Tabs Navigation */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid var(--border-subtle)",
          background: "rgba(6, 10, 20, 0.9)",
          padding: "0 14px",
          overflowX: "auto",
        }}
      >
        {[
          { id: "diff", label: "Code Diff & Patch", icon: FileCode },
          { id: "root", label: "Root Cause & Architecture", icon: Sparkles },
          { id: "steps", label: "Mitigation Checklist", icon: ListOrdered },
          { id: "dispatch", label: "Team Dispatch & PR", icon: MessageSquare },
        ].map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => {
                playCyberClick();
                setActiveTab(t.id);
              }}
              style={{
                padding: "11px 18px",
                background: "transparent",
                border: "none",
                borderBottom: `2px solid ${isActive ? "var(--accent-cyan)" : "transparent"}`,
                color: isActive ? "var(--accent-cyan)" : "var(--text-muted)",
                fontSize: "12px",
                fontWeight: isActive ? "700" : "500",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "7px",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
            >
              <Icon size={14} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="resolution-content" style={{ padding: "20px 22px" }}>
        <div style={{ marginBottom: "16px" }}><EvidenceList evidence={report.evidence} /></div>
        {/* TAB 1: CODE DIFF & PATCH */}
        {activeTab === "diff" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <CodeDiffViewer
              faultyCode={faultyCode}
              fixedCode={fixedCode || report.fixed_code}
              filename="production-incident-patch.patch"
            />
          </div>
        )}

        {/* TAB 2: ROOT CAUSE & ARCHITECTURE */}
        {activeTab === "root" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Executive Summary */}
            <div
              style={{
                background: "rgba(0, 0, 0, 0.3)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "10px",
                padding: "14px 16px",
              }}
            >
              <h3 style={{ fontSize: "12px", fontWeight: "700", color: "var(--accent-cyan)", marginBottom: "6px" }}>
                EXECUTIVE INCIDENT SUMMARY
              </h3>
              <p style={{ fontSize: "13px", color: "#f1f5f9", lineHeight: 1.6, margin: 0 }}>
                {report.summary || "Draft diagnosis; engineer verification required."}
              </p>
            </div>

            {/* Root Cause Breakdown */}
            <div
              style={{
                background: "rgba(0, 0, 0, 0.3)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "10px",
                padding: "14px 16px",
              }}
            >
              <h3 style={{ fontSize: "12px", fontWeight: "700", color: "#f59e0b", marginBottom: "6px" }}>
                ROOT CAUSE DIAGNOSIS
              </h3>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                {report.root_cause}
              </p>
            </div>

            {/* Prevention Rules */}
            {report.prevention_tips?.length > 0 && (
              <div
                style={{
                  background: "rgba(0, 0, 0, 0.3)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "10px",
                  padding: "14px 16px",
                }}
              >
                <h3 style={{ fontSize: "12px", fontWeight: "700", color: "#10b981", marginBottom: "8px" }}>
                  PREVENTION & GUARDRAIL RULES
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {report.prevention_tips.map((tip, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "12.5px", color: "#cbd5e1" }}>
                      <CheckCircle size={15} color="#10b981" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MITIGATION CHECKLIST */}
        {activeTab === "steps" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
              Check off each mitigation step as you apply the patch to your infrastructure:
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {stepsList.map((step, idx) => {
                const isChecked = !!completedSteps[idx];
                return (
                  <div
                    key={idx}
                    onClick={() => handleStepToggle(idx)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 14px",
                      borderRadius: "8px",
                      background: isChecked ? "rgba(16, 185, 129, 0.1)" : "rgba(0, 0, 0, 0.3)",
                      border: `1px solid ${isChecked ? "rgba(16, 185, 129, 0.3)" : "var(--border-subtle)"}`,
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    <div
                      style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "5px",
                        border: `2px solid ${isChecked ? "#10b981" : "var(--text-muted)"}`,
                        backgroundColor: isChecked ? "#10b981" : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {isChecked && <Check size={14} color="#ffffff" strokeWidth={3} />}
                    </div>

                    <span
                      style={{
                        fontSize: "13px",
                        color: isChecked ? "#6ee7b7" : "#e2e8f0",
                        textDecoration: isChecked ? "line-through" : "none",
                        flex: 1,
                      }}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: TEAM DISPATCH & PR */}
        {activeTab === "dispatch" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {/* Left: Slack Message */}
            <div
              style={{
                background: "rgba(0, 0, 0, 0.35)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "10px",
                padding: "14px 16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <MessageSquare size={14} color="#06b6d4" />
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#f1f5f9" }}>
                    Slack Team Notification
                  </span>
                </div>

                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    onClick={handleCopySlack}
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "6px",
                      padding: "3px 8px",
                      fontSize: "11px",
                      color: copiedSlack ? "#10b981" : "var(--text-muted)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    {copiedSlack ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedSlack ? "Copied" : "Copy"}</span>
                  </button>

                  <button
                    onClick={handleDispatchSlack}
                    disabled={slackSending}
                    style={{
                      background: slackSent
                        ? "rgba(16, 185, 129, 0.2)"
                        : "linear-gradient(135deg, #06b6d4, #6366f1)",
                      border: "none",
                      borderRadius: "6px",
                      padding: "3px 10px",
                      fontSize: "11px",
                      fontWeight: "700",
                      color: "#ffffff",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    {slackSent ? <Check size={12} /> : <Send size={12} />}
                    <span>{slackSent ? "Sent!" : "Send Webhook"}</span>
                  </button>
                </div>
              </div>

              <div
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "8px",
                  padding: "12px 14px",
                  fontSize: "12.5px",
                  color: "#cbd5e1",
                  lineHeight: 1.6,
                  fontFamily: "var(--font-mono)",
                }}
              >
                {action?.parsed?.slack_message || "Slack notification formatted and ready."}
              </div>
            </div>

            {/* Right: GitHub PR Draft */}
            <div
              style={{
                background: "rgba(0, 0, 0, 0.35)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "10px",
                padding: "14px 16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <GitPullRequest size={14} color="#8b5cf6" />
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#f1f5f9" }}>
                    GitHub Pull Request Draft
                  </span>
                </div>

                <button
                  onClick={handleCopyPR}
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "6px",
                    padding: "3px 8px",
                    fontSize: "11px",
                    color: copiedPR ? "#10b981" : "var(--text-muted)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  {copiedPR ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedPR ? "Copied" : "Copy PR Body"}</span>
                </button>
              </div>

              <div
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "8px",
                  padding: "12px 14px",
                  fontSize: "12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <div style={{ fontFamily: "var(--font-mono)", color: "var(--accent-cyan)", fontWeight: "700" }}>
                  {action?.parsed?.github_pr_title || "fix: automated incident resolution patch"}
                </div>
                <div style={{ color: "var(--text-secondary)", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                  {action?.parsed?.github_pr_body || "PR description with automated regression tests."}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
