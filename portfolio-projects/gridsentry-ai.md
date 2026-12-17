---
title: "GridSentry AI"
slug: "gridsentry-ai"
tagline: "Hybrid wind-and-solar grid platform that unifies 24–48h output forecasting, unsupervised anomaly detection with SHAP attribution, and citation-grounded repair guidance in one streaming pipeline."
domain: "Machine Learning | Data Engineering | Renewable Energy"
date_range: "2026"
role: "Team [VERIFY] — 4-pillar architecture credited on CV; team size and individual ownership not documented"
status: "Active"
tech_stack: ["Python", "Apache Kafka", "TimescaleDB", "Apache Parquet", "PyTorch", "Prophet", "LSTM", "Isolation Forest", "Autoencoder", "SHAP", "LangChain", "ChromaDB", "FastAPI", "Streamlit", "Docker", "MLflow"]
repo_url: ""
featured: true
---

# GridSentry AI

> A working prototype that turns replayed wind and solar telemetry into 24–48 hour output forecasts, explained anomaly alerts, and manual-cited repair steps inside one streaming pipeline.

## Overview & Problem

Wind and solar assets fail in different ways and at different frequencies: wind telemetry is vibration-heavy and high-frequency, while solar telemetry is electrical and arrives more slowly. A single grid view has to hold both, forecast their combined output against demand, flag an asset before it fails, and then tell a technician what to do about it. The hard constraints were latency and attribution: anomaly detection has to return in under 500 ms per window, forecasting has to account for two independent sources of volatility (wind speed and cloud cover) at once, and repair guidance has to cite OEM manuals rather than invent a torque specification.

## Architecture & Approach

The system is organised as four pillars, from telemetry ingestion through to MLOps:

- **Pillar 1 — Ingestion and storage.** Open-source historical wind and solar datasets are replayed through **Apache Kafka** at a fixed rate to imitate live sensors (planned field protocols: Sparkplug B / OPC-UA for wind and MQTT for solar). Kafka topics stay split by source; the streams are joined only at the feature layer. **TimescaleDB** holds hot time-series for sub-second queries, while aggregated data lands in **Apache Parquet** as a cold data lake for batch training. Weather API data is synchronised against asset output so a generation dip can be attributed to weather or hardware.
- **Pillar 2 — Predictive analytics and XAI.** **Prophet** and an **LSTM** produce a combined wind-plus-solar output forecast against demand for the next 24–48 hours, including low-generation events such as a cloudy, low-wind day. **Isolation Forests** and a **PyTorch autoencoder** run unsupervised over each telemetry window; solar output is compared against theoretical output at the recorded irradiance so cloud cover is not flagged as a fault. **SHAP** values attribute each alert to specific sensors (for example, oil temperature at 70% contribution in the proposal).
- **Pillar 3 — Diagnostic assistant.** On a confirmed anomaly, **LangChain** queries a **ChromaDB** vector index of chunked OEM manuals and maintenance guides, and returns repair steps with citations back to the source chunks. If nothing relevant is retrieved, the intended behaviour is to return nothing rather than a plausible guess.
- **Pillar 4 — MLOps and security.** **MLflow** tracks model versions, hyperparameters, and metrics; data-drift monitoring with automated retraining triggers is planned. The proposal also specifies end-to-end telemetry encryption and role-based access control (RBAC) for the dashboard. The serving path is **FastAPI** with a **Streamlit** console (or React + D3 per the proposal), containerised with **Docker** and wired to **GitHub Actions CI/CD**.

### Data and scale targets

These are SRS targets for the full deployment; the prototype replays a subset of open-source data.

| Dimension | Target |
|---|---|
| Wind assets | 20 turbines |
| Wind signals | Gearbox vibration, blade pitch, wind speed, oil temperature |
| Wind volume | ~3 GB/day |
| Solar assets | 5,000 panels across 10 inverters |
| Solar signals | Panel voltage, string current, irradiance, ambient temperature |
| Solar volume | ~1 GB/day |
| Training pool | ~2.5 TB — three years of historical wind, solar, and weather data |
| RAG knowledge base | 50 GB of technical manuals across turbine and inverter brands |
| Detection latency | Under 500 ms per window |

## Key Highlights & Metrics

- **Streaming architecture:** 4-pillar pipeline with Kafka topics split by source, TimescaleDB for hot time-series, and Parquet as the cold data lake for batch training.
- **Forecasting:** Prophet + LSTM combined wind-and-solar output forecast against demand over a 24–48 hour horizon.
- **Anomaly detection:** Isolation Forest + PyTorch autoencoder under a sub-500 ms per-window target, with physics-aware comparison of measured versus theoretical solar output at recorded irradiance.
- **Explainable alerts:** SHAP attributes each alert to individual sensors, so an operator sees which signal drove the flag rather than a bare probability.
- **Retrieval-grounded guidance:** LangChain + ChromaDB RAG over OEM documentation returning repair steps with citations; the CV states it indexes 10,000+ pages of manuals.
- **Prototype honesty:** Runs on replayed historical datasets, not live sensors; no field validation has been performed.

## Tech Stack

- **Languages:** Python, SQL, JavaScript/TypeScript (proposal)
- **Frameworks & Libraries:** PyTorch, Scikit-Learn, Prophet, XGBoost (proposal), SHAP, LIME (proposal), LangChain, LlamaIndex / HuggingFace Embeddings (proposal), FastAPI, Uvicorn, Streamlit, Apache Kafka, React + D3 (proposal)
- **Tools / Infrastructure:** TimescaleDB (or InfluxDB), PostgreSQL, ChromaDB (or Pinecone), Apache Parquet, MLflow, Docker, GitHub Actions, planned MQTT / Sparkplug B / OPC-UA ingestion

## Links & Media

- Repository: `[ADD LINK]`
- Assets / Screenshots found: `gridsentry-ai.html` (local portfolio case study); inline SVG pipeline diagram and the `farm-canvas` Three.js farm simulation in `Test.zip` → `Test/index.html` / `gridsentry-ai.html`; `Aegis-Grid Technical Proposal.pdf` (5-page proposal, local)

## Notes / Verification Needed

- **[VERIFY] Project naming conflict:** The portfolio case study names the project **GridSentry AI**, while the CV and the proposal PDF name it **Aegis-Grid** (proposal subtitle: "Enterprise-Grade Hybrid Renewable Energy Management & Self-Healing Infrastructure"). The scope, stack, and metrics overlap almost completely, so they are merged here as one project. Pick one public name and use it consistently.
- **[VERIFY] RAG corpus size conflict:** The CV says "LangChain/ChromaDB RAG assistant indexing 10,000+ pages of manuals" and the proposal lists 10,000+ pages as the knowledge base, but the proposal's Phase 3 says "Parse 3–4 sample PDF manuals" and the portfolio case study's limitations state the vector knowledge base is populated from "a limited sample of manuals, not the full 50 GB corpus described in the SRS". Do not claim 10,000+ indexed pages until confirmed.
- **[VERIFY] Role and team size:** The proposal addresses "the team" in a competition context and the CV says "Architected a 4-pillar … pipeline", but no source states team size or which pillars/components Mohamed personally owned.
- **[VERIFY] Stack alternatives:** The proposal lists options (TimescaleDB *or* InfluxDB; ChromaDB *or* Pinecone; Streamlit *or* React + D3), while the portfolio and CV settle on TimescaleDB, ChromaDB, and Streamlit. Confirm the stack that was actually implemented.
- **[VERIFY] Missing links and metadata:** No repository URL, live demo URL, screenshot, or date range beyond "2026" was found in the local sources.
