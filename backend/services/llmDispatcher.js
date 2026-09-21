// Multi-Provider LLM Dispatcher for AutoFix AI
// Supports Groq, Anthropic, OpenAI, and Google Gemini with graceful fallback

function getActiveProvider() {
  if (process.env.DEFAULT_AI_PROVIDER) {
    const pref = process.env.DEFAULT_AI_PROVIDER.toLowerCase();
    if (pref === "groq" && (process.env.GROQ_API_KEY || process.env.ANTHROPIC_API_KEY?.startsWith("gsk_"))) return "groq";
    if (pref === "anthropic" && process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_API_KEY.startsWith("gsk_")) return "anthropic";
    if (pref === "openai" && process.env.OPENAI_API_KEY) return "openai";
    if (pref === "gemini" && process.env.GEMINI_API_KEY) return "gemini";
  }

  // Automatic detection based on available keys:
  if (process.env.GROQ_API_KEY) return "groq";
  // Handle case where user put a Groq key (starts with gsk_) in ANTHROPIC_API_KEY
  if (process.env.ANTHROPIC_API_KEY?.startsWith("gsk_")) return "groq";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.GEMINI_API_KEY) return "gemini";

  return null;
}

function getProviderInfo() {
  const active = getActiveProvider();
  return {
    activeProvider: active,
    availableProviders: [
      process.env.GROQ_API_KEY || process.env.ANTHROPIC_API_KEY?.startsWith("gsk_") ? "groq" : null,
      process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_API_KEY.startsWith("gsk_") ? "anthropic" : null,
      process.env.OPENAI_API_KEY ? "openai" : null,
      process.env.GEMINI_API_KEY ? "gemini" : null,
    ].filter(Boolean),
    isConfigured: !!active,
  };
}

function extractJSON(text) {
  if (!text) return null;
  try {
    const clean = text.replace(/```json\n?|```\n?/gi, "").trim();
    const match = clean.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    if (match) return JSON.parse(match[0]);
  } catch (_) {}

  try {
    const blocks = [...text.matchAll(/\{[\s\S]+?\}/g)];
    for (let i = blocks.length - 1; i >= 0; i--) {
      try { return JSON.parse(blocks[i][0]); } catch (_) {}
    }
  } catch (_) {}

  try { return JSON.parse(text); } catch (_) {}
  return null;
}

async function callGroq({ system, prompt, maxTokens = 2000, jsonMode = false }) {
  const key = process.env.GROQ_API_KEY || process.env.ANTHROPIC_API_KEY;
  const messages = [];
  if (system) messages.push({ role: "system", content: system });
  messages.push({ role: "user", content: prompt });

  const body = {
    model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    messages,
    max_tokens: maxTokens,
    temperature: 0.2,
  };
  if (jsonMode) {
    body.response_format = { type: "json_object" };
  }

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(`Groq API error (${res.status}): ${errData.error?.message || res.statusText}`);
  }

  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content || "";
  return { raw, parsed: extractJSON(raw) };
}

async function callAnthropic({ system, prompt, maxTokens = 2000 }) {
  const key = process.env.ANTHROPIC_API_KEY;
  const body = {
    model: process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-20241022",
    max_tokens: maxTokens,
    messages: [{ role: "user", content: prompt }],
  };
  if (system) body.system = system;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(`Anthropic API error (${res.status}): ${errData.error?.message || res.statusText}`);
  }

  const data = await res.json();
  const raw = (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");

  return { raw, parsed: extractJSON(raw) };
}

async function callOpenAI({ system, prompt, maxTokens = 2000, jsonMode = false }) {
  const key = process.env.OPENAI_API_KEY;
  const messages = [];
  if (system) messages.push({ role: "system", content: system });
  messages.push({ role: "user", content: prompt });

  const body = {
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages,
    max_tokens: maxTokens,
    temperature: 0.2,
  };
  if (jsonMode) {
    body.response_format = { type: "json_object" };
  }

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(`OpenAI API error (${res.status}): ${errData.error?.message || res.statusText}`);
  }

  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content || "";
  return { raw, parsed: extractJSON(raw) };
}

async function callGemini({ system, prompt, maxTokens = 2000 }) {
  const key = process.env.GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;

  const contents = [];
  if (system) {
    contents.push({ role: "user", parts: [{ text: `SYSTEM INSTRUCTION: ${system}` }] });
    contents.push({ role: "model", parts: [{ text: "Understood. I will strictly follow these instructions." }] });
  }
  contents.push({ role: "user", parts: [{ text: prompt }] });

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents,
      generationConfig: {
        maxOutputTokens: maxTokens,
        temperature: 0.2,
      },
    }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(`Gemini API error (${res.status}): ${errData.error?.message || res.statusText}`);
  }

  const data = await res.json();
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  return { raw, parsed: extractJSON(raw) };
}

async function dispatchLLM({ system, prompt, maxTokens = 2000, jsonMode = false, provider = null }) {
  const targetProvider = provider || getActiveProvider();

  if (!targetProvider) {
    throw new Error("No AI provider API key configured. Please set GROQ_API_KEY, ANTHROPIC_API_KEY, OPENAI_API_KEY, or GEMINI_API_KEY in backend/.env, or toggle Simulation Mode in the app.");
  }

  switch (targetProvider) {
    case "groq":
      return await callGroq({ system, prompt, maxTokens, jsonMode });
    case "anthropic":
      return await callAnthropic({ system, prompt, maxTokens });
    case "openai":
      return await callOpenAI({ system, prompt, maxTokens, jsonMode });
    case "gemini":
      return await callGemini({ system, prompt, maxTokens });
    default:
      throw new Error(`Unsupported AI provider: ${targetProvider}`);
  }
}

module.exports = {
  dispatchLLM,
  getActiveProvider,
  getProviderInfo,
  extractJSON,
};
