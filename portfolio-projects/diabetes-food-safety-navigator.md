---
title: "Diabetes Food Safety Navigator"
slug: "diabetes-food-safety-navigator"
tagline: "Retrieval-grounded clinical QA that answers diabetes food-safety questions strictly from indexed ADA 2026 guidance and refuses anything outside its scope."
domain: "Generative AI | Clinical RAG | Full-Stack"
date_range: "Aug 2026"
role: "Solo [VERIFY] — full-stack RAG pipeline, FastAPI backend, safety guardrails, evaluation, and React/Streamlit interfaces"
status: "Completed"
tech_stack: ["Python", "FastAPI", "Uvicorn", "PostgreSQL", "Supabase", "pgvector", "Gemini API", "LangChain", "React", "Streamlit", "pytest", "SQL"]
repo_url: "https://github.com/Moharidy05/Instant-ODC"
featured: true
---

# Diabetes Food Safety Navigator

> A clinical RAG system that grounds every diabetes food-safety answer in indexed ADA 2026 guidance, validates citations in code, and refuses insulin-dosing, emergency, and unrelated questions by design.

## Overview & Problem

People with diabetes ask concrete food questions: "Can I eat this?", "Is this food suitable?", "What can I eat instead?", and "Show me foods that are encouraged, caution, or better to limit." General-purpose chatbots answer these from memory and get them wrong in ways that matter for glucose control. The constraint is traceability: every answer has to map back to an indexed clinical source, and the system has to know when to refuse. Insulin dosing, medication adjustment, emergency care, and comorbidity-specific advice are out of scope unless the matching disease layer is indexed and activated.

## Architecture & Approach

The system is a seven-step pipeline that keeps orchestration, safety, and answering logic in `src/` and exposes them through a thin FastAPI layer under `backend/app`:

1. **Index.** Guideline PDFs (`data/raw/dc26s005.pdf` — ADA *Standards of Care in Diabetes 2026*, Section 5) are extracted, inspected page by page, chunked by section, embedded, and stored in Supabase Postgres with **pgvector** (`src/ingestion/`). SQL migrations `001`–`007` cover pgvector, tables, the `match_chunks` function, retrieval logs, food-guidance tables, diagnostics, and optional deduplication.
2. **Retrieve.** A question is embedded and matched against the chunk index with a configurable top-k. Retrieval can be exercised alone through `/evidence/search`, which returns passages without generating an answer.
3. **Rerank and score.** Candidates are reranked and scored in `src/retrieval/`, then passed through a confidence threshold before generation is allowed (`src/safety/`).
4. **Generate with citations.** Answers are produced from retrieved context only (Gemini API via `src/ai/`); `src/answering/` then validates that each claim maps back to a chunk that was actually returned.
5. **Classify and substitute.** The food layer (`src/food/`) produces encouraged / caution / limit lists and returns evidence-tied substitutions for a named food, such as orange juice.
6. **Guard.** A scope guard runs before generation, always: dosing questions, medication changes, emergencies, comorbidity questions without an active layer, and unrelated questions (for example, a sports result) are refused rather than answered.
7. **Log and evaluate.** Retrieval logs are stored in Postgres, and `/evaluation/run` runs a fixed test set against a chosen disease layer.

**Disease layers.** Layer configuration lives in `config/` and routing in `src/layers/`. The active layer is **diabetes**. The case study lists inactive configuration-only layers: chronic kidney disease, cardiovascular disease, hypertension, atherosclerotic cardiovascular disease, obesity, thyroid disorders, diabetic neuropathy and diabetic foot ulcers, and diabetic retinopathy and maculopathy. Inactive layers answer nothing until their source documents are indexed and the layer is activated.

**Resilience.** If Supabase or Gemini credentials are absent, the system falls back to local lexical retrieval over `data/chunks/chunks.jsonl` plus a deterministic answer path. The React frontend calls the FastAPI backend and shows an explicit offline fallback label when the backend is unreachable; a Streamlit demo (`app.py`) is kept as a backup interface.

### API surfaces

| Route | Purpose |
|---|---|
| `/ask` | Grounded question answering with optional chunk display |
| `/evidence/search` | Retrieval only, no generation |
| `/foods/guidance-list` | Encouraged, caution, and limit lists per disease layer |
| `/foods/substitutions` | Evidence-tied swaps for a specific food |
| `/evaluation/run` | Batch evaluation over the fixed test set |
| `/layers` | Lists active and inactive disease layers |
| `/health` | Readiness booleans only; never returns secret values |

## Key Highlights & Metrics

- **Grounded corpus:** ADA *Standards of Care in Diabetes 2026*, Section 5, chunked by section and indexed in Supabase Postgres with pgvector, with SQL migrations `001`–`007`.
- **Safety as code:** Pre-generation scope guard, confidence thresholding, unsupported-claim checks, and strict citation validation that rejects claims not traceable to retrieved chunks.
- **Backend delivery:** FastAPI REST API on Uvicorn with `/ask`, `/evidence/search`, `/foods/substitutions`, `/foods/guidance-list`, and `/evaluation/run` (plus `/layers` and `/health`), verified with `pytest tests/test_backend.py` and CI/CD checks.
- **Runs without live services:** Local lexical retrieval over a JSONL chunk file and deterministic answer fallback keep the demo and test suite reproducible without Supabase or Gemini credentials; `/health` reports readiness booleans only and API retrieval uses anon-key Supabase access.
- **Two frontends:** React app (Vite dev server on port 5173) with offline fallback label, plus a Streamlit tabbed demo on port 8501.
- **Evaluation hook:** `/evaluation/run` executes a fixed test set per disease layer and retrieval logs persist in Postgres. No accuracy figures are published in the sources.

## Tech Stack

- **Languages:** Python, SQL, JavaScript (React)
- **Frameworks & Libraries:** FastAPI, Uvicorn, Supabase client, Gemini API, LangChain, React, Streamlit, pytest, pydantic request/response schemas
- **Tools / Infrastructure:** PostgreSQL / Supabase with pgvector, SQL migrations, CI/CD checks, pnpm/npm, environment-based configuration, local JSONL fallback index

## Links & Media

- Repository: https://github.com/Moharidy05/Instant-ODC
- Assets / Screenshots found: `diabetes-food-safety.html` (local portfolio case study with the interactive Three.js `rag-canvas` retrieval instrument); `README.md` (project README with API, SQL, and pipeline commands); inline SVG request-path diagram in `Test.zip` → `Test/index.html`

## Notes / Verification Needed

- **[VERIFY] Endpoint count conflict:** The CV says "5 FastAPI REST API backend endpoints (/ask, /evidence/search, /foods/substitutions, /foods/guidance-list, /evaluation/run)", while the portfolio case study and README also document `/layers` and `/health` (7 routes total). Confirm whether the headline should read "5 functional endpoints" or "7 routes".
- **[VERIFY] LangChain usage conflict:** The portfolio case-study badge reads "LangChain + Gemini", but the CV stack list and the project README describe direct Gemini API usage in `src/ai/` and never mention LangChain. Confirm whether LangChain is actually part of the pipeline.
- **[VERIFY] Role not explicitly stated:** Neither the CV nor the case study labels the project solo or team; both read as an end-to-end personal build. Confirm role before publishing.
- **[VERIFY] Missing links:** No repository URL, live demo URL, or screenshot was found in the local sources.
- **[VERIFY] Status wording:** The portfolio calls it a "working research prototype" with no clinical validation, clinician review, or patient testing; the CV lists it as a completed project dated Aug 2026. Adjust the status label if the prototype is still being extended.
