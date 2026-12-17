---
title: "AETHER — AI-Accelerated Aerodynamic Simulation"
slug: "aether-aerodynamic-surrogate"
tagline: "Resolution-invariant Fourier Neural Operator surrogate targeting millisecond 2D airfoil field predictions in place of minutes-to-hours RANS CFD solves."
domain: "Scientific Computing | Machine Learning"
date_range: "2026 – Present"
role: "Team — 6-member Agile team; FNO surrogate and MLOps work credited on CV, individual ownership split not documented"
status: "Active"
tech_stack: ["Python", "PyTorch", "CUDA", "Fourier Neural Operators (FNO)", "OpenFOAM", "ONNX", "TensorRT", "FastAPI", "Docker", "MLflow", "CI/CD"]
repo_url: ""
featured: true
---

# AETHER — AI-Accelerated Aerodynamic Simulation

> An ML surrogate pipeline that replaces slow RANS CFD solves with resolution-invariant neural-operator predictions of 2D airfoil flow fields, wrapped in a full MLOps serving path.

## Overview & Problem

Aerodynamic design sweeps are bottlenecked by RANS CFD solves that take minutes to hours per geometry. AETHER learns a surrogate of the 2D airfoil field so that lift, drag, and flow behaviour can be queried in milliseconds, letting engineers search a design space far faster than a traditional solver loop. The project is an ongoing effort benchmarked on the AirfRANS and OpenFOAM datasets and is explicitly targeting a 90%+ reduction in design-sweep iteration time.

## Architecture & Approach

- **Surrogate model.** A resolution-invariant **Fourier Neural Operator (FNO)** implemented in PyTorch on CUDA with FP16 precision. Training combines a composite L2 loss with physics-boundary losses so predictions respect the governing flow boundary conditions.
- **Benchmark protocol.** Two architectures — **FNO versus CNN/U-Net** — are benchmarked across identical data splits in a 6-member Agile team. Evaluation covers wall-clock speedup, lift coefficient (CL) error, drag coefficient (CD) error, and out-of-distribution generalization.
- **Data.** Ground-truth RANS solutions across **AirfRANS** and **OpenFOAM** datasets for 2D airfoil field prediction.
- **MLOps path.** **Monte Carlo Dropout** for predictive uncertainty, **ONNX/TensorRT** export for optimised inference, a containerised **FastAPI REST API** served via **Docker**, **MLflow** experiment and model tracking, and **CI/CD** pipelines.

## Key Highlights & Metrics

- **Resolution-invariant operator learning:** Custom FNO in PyTorch (CUDA, FP16) with composite L2 and physics-boundary losses for 2D airfoil field prediction.
- **Head-to-head benchmark:** FNO vs. CNN/U-Net on identical splits, reporting wall-clock speedup, CL/CD error, and out-of-distribution generalization.
- **Stated goal:** Replace minutes-to-hours RANS CFD solves with millisecond 2D airfoil field predictions, targeting a 90%+ reduction in design-sweep iteration time. These are targets; no achieved values are published yet.
- **End-to-end MLOps:** Monte Carlo Dropout uncertainty, ONNX/TensorRT export, Dockerised FastAPI serving, MLflow tracking, and CI/CD.
- **Team delivery:** Built within a 6-member Agile team with shared evaluation splits.

## Tech Stack

- **Languages:** Python (CUDA kernels/FP16 training)
- **Frameworks & Libraries:** PyTorch, Fourier Neural Operators (FNO), ONNX, TensorRT, FastAPI, Scikit-Learn (adjacent tooling), OpenFOAM (data generation)
- **Tools / Infrastructure:** CUDA, Docker, MLflow, CI/CD pipelines, AirfRANS dataset, OpenFOAM datasets

## Links & Media

- Repository: `[ADD LINK]`
- Assets / Screenshots found: None in the local sources (CV-only project)

## Notes / Verification Needed

- **[VERIFY] Targets versus measured results:** The CV describes "replacing minutes-to-hours RANS CFD solves with millisecond 2D airfoil field predictions" and "targeting a 90%+ reduction in design-sweep iteration time". No achieved speedup, CL/CD error, or OOD metric is reported yet; do not present the targets as measured outcomes.
- **[VERIFY] Missing links and media:** No repository URL, live demo, screenshot, or portfolio case study exists in the local sources for AETHER.
- **[VERIFY] Individual contribution:** The CV states a 6-member Agile team and a 2-architecture benchmark, but not which components Mohamed owns personally.
- **[VERIFY] Dataset details:** AirfRANS and OpenFOAM are named, but dataset sizes, splits, and the exact physics-boundary loss formulation are not documented in the local sources.
