# 🤖 AutoFix AI — Autonomous DevOps Incident Response Agent

> A multi-agent AI command center that automatically ingests incidents, plans investigations, conducts web searches, validates fixes with self-correction, and dispatches remediation artifacts — in under 2 minutes vs 45+ minutes manually.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://autofix-ten-zeta.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Afnan-0206/autofix-ai-incidents)
[![React](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Tailwind%20%7C%20TS-blue?style=for-the-badge&logo=react)](https://autofix-ten-zeta.vercel.app/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20Express-green?style=for-the-badge&logo=node.js)](https://github.com/Afnan-0206/autofix-ai-incidents)

---

## 🌐 Live Deployment

🚀 **Production Web App:** [https://autofix-ten-zeta.vercel.app/](https://autofix-ten-zeta.vercel.app/)

Access the live incident response command center and the interactive agent observability grid directly in your browser with zero setup required.

---

## 🏗️ Project Structure

```
autofix-ai/                     ← root (repository root)
├── package.json                ← runs both servers with concurrently
├── .gitignore
├── README.md                   ← project documentation & guide
│
├── backend/                    ← Node.js Express server (port 3001)
│   ├── package.json
│   ├── index.js                ← multi-provider AI proxy (Anthropic, Gemini, OpenAI, Groq)
│   ├── .env.example            ← configuration template
│   └── .env                    ← private API keys (never committed)
│
└── frontend/                   ← React + Tailwind + TypeScript UI (port 3000)
    ├── package.json
    ├── components.json         ← shadcn/ui configuration
    ├── tsconfig.json           ← TypeScript configuration
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js            ← React entry point
        ├── index.css           ← Pure dark black design system & Tailwind tokens
        ├── App.jsx             ← Incident Command Pipeline & View Switcher
        ├── components/
        │   ├── Header.jsx              ← Status HUD, telemetry & Live Demo link
        │   ├── PipelineVisualizer.jsx  ← Autonomous multi-agent pipeline visualizer
        │   ├── IncidentInput.jsx       ← Ingestion console & webhook simulation
        │   ├── AgentActivityStream.jsx ← High-speed terminal log feed
        │   ├── AgentCardsGrid.jsx      ← Multi-agent reasoning cards
        │   ├── ResolutionHub.jsx       ← Interactive code diff, checklist & dispatch
        │   ├── AnalyticsHUD.jsx        ← MTTR metrics & cost-savings tracker
        │   ├── SettingsModal.jsx       ← Dynamic AI provider configuration
        │   ├── WidgetDashboard.tsx     ← Agent observability dashboard
        │   ├── demo.tsx                ← Full draggable grid demo component
        │   └── ui/
        │       └── draggable-widget-grid.tsx ← Tiled, draggable/reorderable grid engine
        └── lib/
            └── utils.ts        ← shadcn cn() helper utility
```

---

## ⚡ Quick Start — Local Setup

### Step 1 — Verify Node.js 18+

```bash
node --version
# Should print v18.x.x or higher
```

### Step 2 — Install All Dependencies

From the repository root, run:

```bash
npm run setup
```

This installs packages for root, backend, and frontend in one step.

---

### Step 3 — (Optional) Add Your AI API Keys

AutoFix AI includes a **full autonomous simulation engine** with pre-baked incident traces that works offline out of the box.

To enable live generative agent reasoning:
```bash
cp backend/.env.example backend/.env
```

Open `backend/.env` and add your preferred provider key (Anthropic, Gemini, OpenAI, or Groq):
```env
# Choose any provider:
GEMINI_API_KEY=your-gemini-key
# or
ANTHROPIC_API_KEY=sk-ant-your-key
# or
OPENAI_API_KEY=sk-your-openai-key
```

---

### Step 4 — Run Local Dev Environment

```bash
npm start
```

Starts both servers simultaneously:
- **Backend API:** [http://localhost:3001](http://localhost:3001)
- **Frontend App:** [http://localhost:3000](http://localhost:3000)
- **Live Vercel Production:** [https://autofix-ten-zeta.vercel.app/](https://autofix-ten-zeta.vercel.app/)

---

## 🧠 Autonomous Multi-Agent Pipeline

```
Incident Input (Raw Error / Webhook)
       │
       ▼
[1. Manager Agent]     → Analyzes error, forms structured plan (JSON)
       │
       ▼
[2. Researcher Agent]  → Real-time web queries (StackOverflow, GitHub Issues, Docs)
       │
       ▼
[3. Analyst Agent]     → Synthesizes research, writes targeted fix
       │
       ▼
[4. Tester Agent]      → Quality gate verification
       │
       ├── REJECTED?  → Automatic Self-Correction Loop (Researcher + Analyst Retry)
       │
       ▼ PASSED
[5. Writer Agent]      → Formulates RCA, verification checklist & code diff
       │
       ▼
[6. Action Agent]      → Stages PR, generates Slack alert & team notifications
```

---

## 📊 Draggable Observability Dashboard

AutoFix AI features a draggable, responsive widget grid powered by Motion:
- **Runs Today** — Heatmap of incident remediation throughput
- **System Status** — 30-day operational uptime and health
- **Total Cost** — Real-time compute and LLM expenditure
- **Error Breakdown** — Timeout, rate-limit, and tool-call categorizations
- **Recent Traces** — Sub-second latency distributions & agent execution times
- **Eval Scores** — Faithfulness, Relevancy, and Correctness metrics
- **Tool Calls** — Web search, code interpreter, and doc retrieval counts
- **Token Usage by Model** — Multi-model consumption tracking

---

## 🔒 Security Architecture

```
Browser / Frontend
       │
       │  POST /api/chat  (No API keys exposed)
       ▼
Backend Express Proxy  ← API keys live securely in backend/.env
       │
       │  Authorized headers attached
       ▼
AI Provider (Anthropic / Gemini / OpenAI / Groq)
```

---

## 🎯 Demo & Verification

1. Open [https://autofix-ten-zeta.vercel.app/](https://autofix-ten-zeta.vercel.app/) or [http://localhost:3000](http://localhost:3000).
2. Select an incident preset (e.g. *PostgreSQL Connection Pool Exhaustion*, *Kubernetes OOMKilled*, *Stripe Webhook Signature Verification*, *Redis Cache Stampede*).
3. Click **Execute Remediation Pipeline**.
4. Observe real-time agent coordination, high-speed terminal telemetry, and multi-agent artifact cards.
5. Switch tabs to **Agent Observability Grid** to interact with the draggable layout.
6. Inspect the generated resolution with unified code diff, checklist, and team dispatch alerts.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Live App** | [Vercel Deployment](https://autofix-ten-zeta.vercel.app/) |
| **Frontend** | React 18, Tailwind CSS v4, TypeScript, Motion |
| **Design System** | Pure Dark Obsidian (#000000), Curated Palettes, Zero Halos |
| **Backend** | Node.js Express, CORS, Multi-Provider LLM Proxy |
| **Component Engine** | shadcn/ui structure (`/components/ui`, `components.json`) |
| **Icons & Audio** | Lucide React, Web Audio Synthesizer |
| **Automation** | Concurrently multi-process orchestrator |

---

## 📄 License & Attribution

Developed with ❤️ for Autonomous DevOps Incident Command.  
Live production app: [https://autofix-ten-zeta.vercel.app/](https://autofix-ten-zeta.vercel.app/)