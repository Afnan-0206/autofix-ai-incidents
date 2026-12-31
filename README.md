# AutoFix AI

An incident-investigation workspace for developers and operations teams. Enter an error log or choose a sample incident, follow a six-stage investigation, and review the suggested code fix before deciding what to do next.

## What you can do

- Enter an incident or select a built-in example without a live AI account.
- Follow the manager, researcher, analyst, tester, writer and action stages in the incident timeline.
- Review findings, proposed code changes, verification recommendations and generated incident artifacts.
- Explore agent activity in the interactive observability dashboard.
- Configure a backend AI provider for live reasoning instead of the built-in simulation.
- Configure optional Slack and GitHub integrations for dispatching notifications or creating issues; these are real external actions when configured.

AutoFix AI offers **recommendations**, not a guarantee that a proposed patch is correct or safe. Simulation data is distinct from live investigation. The app does not itself execute or deploy proposed code fixes.

## Get running

Requires Node.js 18+ and npm.

```sh
npm run setup
npm start
```

The React interface runs at **http://localhost:3000** and the Express backend at **http://localhost:3001**. Start in simulation mode and select a sample incident.

### Optional live AI

Copy [backend/.env.example](backend/.env.example) to `backend/.env` and fill in one supported provider key (Groq, Anthropic, OpenAI or Gemini). Keep credentials server-side and out of git. Configure Slack or GitHub only in a trusted local environment if you intend to test those integrations; do not expose credential-backed endpoints publicly without access control.

## How it works

| Stage | Output |
| --- | --- |
| Manager | Investigation plan |
| Researcher | Supporting information |
| Analyst | Proposed remediation |
| Tester | Review and potential retry |
| Writer | Incident summary and artifacts |
| Action | Suggested or configured dispatch |

- **Frontend:** React, Tailwind, TypeScript and Motion. See [frontend/src/App.jsx](frontend/src/App.jsx), [components](frontend/src/components/) and [incident presets](frontend/src/data/incidentPresets.js).
- **Backend:** Express API, multi-provider [LLM dispatcher](backend/services/llmDispatcher.js), [web search helper](backend/services/webSearchService.js) and [integration routes](backend/index.js).

## API overview

- `GET /health`: configuration and service health.
- `POST /api/chat`: server-side provider completion.
- `POST /api/search`: research queries.
- `POST /api/slack`: simulated or configured message dispatch.
- `POST /api/github-issue`: simulated or configured issue creation.

## Check a change

```sh
npm run build
npm run test --prefix frontend -- --watchAll=false
```

The test command is provided by the frontend tooling; a complete automated test suite is not yet established. Keep credentials absent when performing a simulated smoke test: choose an incident, run the pipeline, inspect the proposed resolution and open the observability dashboard. Only enable live dispatch with explicit intent.

## Limits and next steps

- The built-in simulator illustrates the workflow; simulated results are not independently validated evidence.
- Live provider availability and search results depend on configuration and external services.
- Estimated manual effort or downtime costs must not be interpreted as measured customer outcomes.
- Proposed fixes need an engineer's review and real tests before deployment.

[Research provenance and validation roadmap](https://github.com/Afnan-0206/autofix-ai-incidents/issues/1).
