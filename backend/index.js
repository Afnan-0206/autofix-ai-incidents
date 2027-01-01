require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { dispatchLLM, getProviderInfo } = require("./services/llmDispatcher");
const { searchWeb } = require("./services/webSearchService");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// ── Health Check ─────────────────────────────────────────────────────────────
app.get("/health", (req, res) => {
  const info = getProviderInfo();
  res.json({
    status: "ok",
    activeProvider: info.activeProvider,
    availableProviders: info.availableProviders,
    isConfigured: info.isConfigured,
    apiKeyConfigured: info.isConfigured,
    slackConfigured: !!process.env.SLACK_WEBHOOK_URL,
    githubConfigured: !!(process.env.GITHUB_TOKEN && process.env.GITHUB_REPO),
    serverTime: new Date().toISOString(),
  });
});

// ── Main LLM Completion Route ────────────────────────────────────────────────
app.post("/api/chat", async (req, res) => {
  try {
    let { system, prompt, messages, maxTokens = 2000, jsonMode = false, provider } = req.body;

    // Normalize Anthropic / OpenAI style messages array if sent
    if (!prompt && Array.isArray(messages) && messages.length > 0) {
      prompt = messages.map(m => (typeof m.content === "string" ? m.content : JSON.stringify(m.content))).join("\n\n");
    }

    // Fallback if prompt is missing or sent as raw body
    if (!prompt && typeof req.body === "string") {
      prompt = req.body;
    }

    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt or messages in request body" });
    }

    const result = await dispatchLLM({
      system,
      prompt,
      maxTokens: req.body.max_tokens || maxTokens,
      jsonMode,
      provider,
    });

    res.json(result);
  } catch (err) {
    console.error("[AutoFix API Error]:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Live Web Search Route ────────────────────────────────────────────────────
app.post("/api/search", async (req, res) => {
  try {
    const { query, queries } = req.body;
    const queryList = Array.isArray(queries) ? queries : query ? [query] : [];

    if (queryList.length === 0) {
      return res.status(400).json({ error: "Missing query or queries parameter" });
    }

    const searchPromises = queryList.slice(0, 4).map(q => searchWeb(q));
    const resultsArrays = await Promise.all(searchPromises);
    const combined = resultsArrays.flat();

    const formattedText = combined
      .map((r, i) => `[Result ${i + 1}] Provenance: ${r.provenance}\nTitle: ${r.title}\nURL: ${r.url || "none"}\nRetrieved at: ${r.retrievedAt}\nQuery: ${r.query}\nSnippet: ${r.snippet || "none"}\nLimitation: ${r.limitation}`)
      .join("\n\n");

    res.json({
      success: true,
      count: combined.filter(r => r.provenance === "live").length,
      results: combined,
      formattedText,
    });
  } catch (err) {
    console.error("[Search Error]:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Slack Webhook Route ──────────────────────────────────────────────────────
app.post("/api/slack", async (req, res) => {
  const { message, blocks, channel } = req.body;
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;

  if (!webhookUrl) {
    // Graceful simulated delivery if webhook isn't configured in .env
    return res.json({
      success: true,
      simulated: true,
      message: "Slack webhook simulated (configure SLACK_WEBHOOK_URL in backend/.env for live delivery)",
      deliveredAt: new Date().toISOString(),
    });
  }

  try {
    const payload = blocks ? { blocks, channel } : { text: message || "🚀 AutoFix AI Notification" };
    const slackRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!slackRes.ok) {
      throw new Error(`Slack returned HTTP ${slackRes.status}`);
    }

    res.json({ success: true, simulated: false });
  } catch (err) {
    console.error("[Slack Dispatch Error]:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── GitHub Issue / PR Route ──────────────────────────────────────────────────
app.post("/api/github-issue", async (req, res) => {
  const { title, body, labels = ["autofix-ai", "incident-resolved"] } = req.body;
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;

  if (!token || !repo) {
    // Graceful simulated ticket if GitHub token isn't configured
    const simulatedIssueNumber = Math.floor(100 + Math.random() * 900);
    return res.json({
      success: true,
      simulated: true,
      issueUrl: `https://github.com/${repo || "organization/production-core"}/issues/${simulatedIssueNumber}`,
      issueNumber: simulatedIssueNumber,
      message: "GitHub issue simulated (configure GITHUB_TOKEN and GITHUB_REPO in backend/.env for live creation)",
    });
  }

  try {
    const ghRes = await fetch(`https://api.github.com/repos/${repo}/issues`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/vnd.github+json",
      },
      body: JSON.stringify({
        title: `[AutoFix AI] ${title}`,
        body,
        labels,
      }),
    });

    const data = await ghRes.json();
    if (!ghRes.ok) {
      throw new Error(data.message || `GitHub error ${ghRes.status}`);
    }

    res.json({
      success: true,
      simulated: false,
      issueUrl: data.html_url,
      issueNumber: data.number,
    });
  } catch (err) {
    console.error("[GitHub Dispatch Error]:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`⚡ AutoFix AI Backend active on http://localhost:${PORT}`);
  const info = getProviderInfo();
  if (info.isConfigured) {
    console.log(`🤖 Active AI Provider: [${info.activeProvider.toUpperCase()}]`);
  } else {
    console.log(`ℹ️ No AI provider API key found in backend/.env - Autonomous Simulation Mode ready!`);
  }
});