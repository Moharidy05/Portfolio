---
title: "Aerial Scene Classification Benchmark"
slug: "aerial-scene-classification"
tagline: "A benchmark of custom and transfer-learning models for 11-class aerial imagery, with a five-model calibrated ensemble reaching 98.87% accuracy."
domain: "Machine Learning | Computer Vision"
date_range: "Unknown [VERIFY]"
role: "Team — contributed to pipeline documentation and integration; individual model ownership is attributed in the repository README; ensemble-level submission"
status: "Completed"
tech_stack: ["Python", "PyTorch", "torchvision", "scikit-learn", "NumPy", "pandas", "Pillow", "Matplotlib", "Seaborn", "tqdm"]
repo_url: "https://github.com/Moharidy05/Neural-Networks-Proj"
featured: true
---

# Aerial Scene Classification Benchmark

> A controlled comparison of four custom PyTorch architectures and a ResNet50 baseline on 11-class overhead imagery, blended into a calibrated five-model ensemble that reaches 98.87% submission accuracy.

## Overview & Problem

The project compares multiple neural architectures for classifying overhead imagery into 11 scene categories. To make the comparison meaningful, every model uses the same stratified split and validation protocol, and final predictions are combined through weights tuned on validation data. The goal is both a strong ensemble submission and a reproducible benchmark of what each architectural idea contributes.

## Architecture & Approach

- **Shared data and evaluation protocol.** 11,476 training images and 1,100 test images split 80/20 (stratified, seed `42`). All models emit predictions in a shared probability format so they can be validated and blended consistently.
- **Custom architectures (four):**
  - VGG-style baseline CNN
  - Multi-scale dilated CNN
  - Custom DenseNet
  - ConvMixer with attention
- **Transfer-learning baseline:** torchvision **ResNet50**.
- **Calibrated ensembling (`src/ensemble.py`).** Discovers compatible model artifacts, searches non-negative blend weights against validation accuracy, and writes the final submission.
- **Test-time augmentation.** Eight-view **D4** (dihedral) TTA is applied at inference for the ensemble.
- **Verification and reporting.** `src/validate_nn.py` checks project artifacts, `src/generate_reports.py` produces report material (PDF/CSV), and a Windows batch runner automates training, validation, ensembling, prediction, and report generation. Jupyter notebooks document exploratory work.

## Key Highlights & Metrics

- **Headline result:** Five-model ensemble reaches **98.87% accuracy** on the 1,100-row submission with eight-view D4 test-time augmentation, and a dense-resolution **F1 of 0.9712**.
- **Dataset and protocol:** 11,476 training images and 1,100 test images across 11 classes, unified stratified 80/20 split with seed `42`.
- **Architectural breadth:** Four custom designs — VGG-style CNN, multi-scale dilated CNN, custom DenseNet, and ConvMixer with attention — benchmarked against a ResNet50 transfer-learning baseline.
- **Calibrated blending:** Non-negative ensemble weights tuned on validation probabilities, followed by automated artifact validation, submission generation, and PDF/CSV reporting.
- **Reproducibility tooling:** Windows batch automation plus validation and report-generation scripts keep the multi-model workflow repeatable.

## Tech Stack

- **Languages:** Python
- **Frameworks & Libraries:** PyTorch, torchvision, scikit-learn, NumPy, pandas, Pillow, Matplotlib, Seaborn, tqdm
- **Tools / Infrastructure:** Jupyter Notebooks, Windows batch automation, PDF/report and CSV artifact generation, custom ensemble weight search

## Links & Media

- Repository: https://github.com/Moharidy05/Neural-Networks-Proj
- Assets / Screenshots found: `root_portfolio-projects_aerial-scene-classification.md` (existing project notes); no screenshots, confusion matrices, or demo media found in local sources

## Notes / Verification Needed

- **[VERIFY] Date range missing:** No start/end dates appear in the existing project notes or `PROJECTS.md`.
- **[VERIFY] Role scope is vague:** The existing notes say "contributed to pipeline documentation and integration; model ownership is attributed to individual contributors in the README", and `PROJECTS.md` says "Team project, with multiple model owners and an ensemble-level submission". Which architectures and scripts Mohamed personally authored is not documented; do not claim ownership of a specific model without checking the repo README.
- **[VERIFY] Repository naming:** `PROJECTS.md` refers to the repo as "Neural-Networks-Proj", while the existing notes use "Aerial Scene Classification Benchmark". Confirm the preferred public title.
- **[VERIFY] Metric attribution:** Both local sources tie 98.87% and F1 0.9712 to the five-model ensemble with 8-view D4 TTA; keep those qualifiers attached to the numbers.
