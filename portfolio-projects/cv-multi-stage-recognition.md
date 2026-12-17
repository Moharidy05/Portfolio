---
title: "Multi-Stage Animal Recognition Pipeline"
slug: "cv-multi-stage-recognition"
tagline: "An end-to-end computer vision pipeline that classifies, segments, detects, and recognizes birds and pets across 17,264 images through one reproducible data backbone and CLI."
domain: "Computer Vision | Deep Learning"
date_range: "Unknown [VERIFY]"
role: "Team — Mohamed Hany authored the Stage 0 data backbone, leakage-free fixed splits, unified CLI, and test/exam scripts; model ownership is split across the team"
status: "Completed"
tech_stack: ["Python", "PyTorch", "torchvision", "EfficientNet", "ResNet", "U-Net", "Faster R-CNN", "MobileNetV3", "OpenCV", "NumPy", "pandas", "scikit-learn", "Pillow", "Matplotlib"]
repo_url: "https://github.com/Moharidy05/CV_Proj"
featured: true
---

# Multi-Stage Animal Recognition Pipeline

> A unified computer vision codebase that runs fine-grained bird and pet classification, semantic segmentation, bird detection, and open-set few-shot recognition over one leakage-free 17,264-image dataset.

## Overview & Problem

The project tackles related but distinct fine-grained recognition tasks across birds and pets: parent-species classification, semantic segmentation, bird object detection, open-set few-shot bird recognition, and pet recognition. Each task needs its own model and evaluation path, while shared data handling, reproducible splits, and a usable end-to-end entry point are needed to integrate the work safely. The repository covers **195 bird species, 9 cat breeds, and 21 dog breeds** across **17,264 images**.

## Architecture & Approach

- **Shared data backbone (`src/data/`).** Owns configuration, preprocessing, dataset loading, and fixed split generation. Splits are leakage-free and reproducible with seed `42`, giving every task the same train/validation/test boundary.
- **Task-specific modules.**
  - `part_a_classification` — parent species classification
  - `part_b_segmentation` — semantic segmentation
  - `part_c_detection` — bird object detection
  - `part_d_bird_fewshot` — open-set few-shot bird recognition
  - `part_e_pet_recognition` — pet recognition
- **Model families.** PyTorch/torchvision implementations drawing on EfficientNet and ResNet backbones, U-Net for segmentation, Faster R-CNN for detection, and MobileNetV3 for lightweight recognition, with OpenCV, scikit-learn, NumPy, pandas, Pillow, and Matplotlib for data handling and reporting.
- **Unified entry point (`main.py`).** A CLI exposes both integrated prediction (single image or folder) and a few-shot workflow where an unseen bird anchor is compared against candidate images. `scripts/` contains test and pipeline scripts and Windows batch runners.
- **Artifacts.** Stage-specific source code, reports, outputs, and model weights are separated; **seven trained checkpoints** are hosted externally and loaded by the pipeline.

## Key Highlights & Metrics

- **Dataset scale:** 17,264 images spanning 195 bird species, 9 cat breeds, and 21 dog breeds.
- **Reproducible data foundation:** Leakage-free, fixed stratified splits with seed `42`, shared by all stages.
- **Five vision tasks in one repo:** Classification, semantic segmentation, bird detection, open-set few-shot bird recognition, and pet recognition behind a common data layer.
- **Integrated inference:** One CLI for image/folder prediction and an unseen-bird anchor-versus-candidates few-shot workflow, with scripts and Windows batch runners for execution.
- **Team integration:** The shared data backbone, fixed splits, unified CLI, and exam/test scripts are attributed to Mohamed Hany in the project README; the repo's model stages are owned by individual team members.
- **Externalized weights:** Seven trained checkpoints hosted outside the repository keep the codebase lightweight.

## Tech Stack

- **Languages:** Python
- **Frameworks & Libraries:** PyTorch, torchvision, EfficientNet, ResNet, U-Net, Faster R-CNN, MobileNetV3, OpenCV, scikit-learn, NumPy, pandas, Pillow, Matplotlib, tqdm
- **Tools / Infrastructure:** Command-line interface (`main.py`), Windows batch runners, externally hosted model checkpoints, stratified fixed-split pipeline

## Links & Media

- Repository: https://github.com/Moharidy05/CV_Proj
- Assets / Screenshots found: `root_portfolio-projects_cv-multi-stage-recognition.md` (existing project notes); no screenshots, diagrams, or demo media found in local sources

## Notes / Verification Needed

- **[VERIFY] Date range missing:** No start/end dates appear in the existing project notes or `PROJECTS.md`.
- **[VERIFY] Role phrasing differs between sources:** The existing project notes say Mohamed "authored the shared data backbone, fixed splits, unified CLI, and test scripts", while `PROJECTS.md` describes "leadership of the shared data pipeline and integration layer". Choose the accurate wording for public use.
- **[VERIFY] No accuracy metrics:** The local sources report task coverage and dataset scale but no per-stage accuracy, mIoU, mAP, or few-shot scores; add measured metrics when available.
- **[VERIFY] Repository naming:** `PROJECTS.md` calls it "CV Multi-Stage Recognition Pipeline" (repo `CV_Proj`), while the existing notes call it "Multi-Stage Animal Recognition Pipeline". Confirm the preferred public title.
