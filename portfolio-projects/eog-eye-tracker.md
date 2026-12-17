---
title: "EOG Eye Tracker"
slug: "eog-eye-tracker"
tagline: "An assistive HCI interface that classifies five electrooculography eye-movement classes — up, down, left, right, and blink — to translate gaze into digital commands."
domain: "Human–Computer Interaction | Signal Processing | Machine Learning"
date_range: "Unknown [VERIFY]"
role: "Solo [VERIFY] — role not explicitly stated in sources"
status: "Completed"
tech_stack: ["Python", "PyQt5", "NumPy", "scikit-learn", "SVM", "pandas"]
repo_url: "https://github.com/Moharidy05/EOG-Signal_Processing"
featured: false
---

# EOG Eye Tracker

> An assistive-technology interface that reads electrooculography signals, classifies five eye-movement classes with an SVM, and presents real-time feedback through a PyQt5 GUI.

## Overview & Problem

The project is an assistive-technology interface that lets a user control a computer using eye movements. It processes Electrooculography (EOG) signals to detect directional gaze and blinking and translate them into digital commands, targeting hands-free cursor control for users who cannot rely on conventional input devices.

## Architecture & Approach

- **Signal classification.** Segments of the EOG signal are mapped to **five classes**: Up, Down, Left, Right, and Blink (the legacy card is titled "EOG Eye Tracker" and the detail page "EOG Eye Movement Interface").
- **Feature extraction.** The detail page's snippet extracts temporal features per signal segment — **mean, standard deviation, and maximum amplitude** — and builds a feature vector for classification.
- **Classifier.** A **Support Vector Machine** (`model.predict`) predicts the movement class, mapped back through `movement_map`.
- **GUI application.** A **PyQt5** interface (`Guitest.py`) provides real-time visual feedback; `MainWindow.update_ui` renders the detected direction in a label.
- **Dataset.** A custom dataset, `eye_movement_ml_ready.csv`, described on the page as "processed for high-accuracy training" from a custom EOG processing script.

## Key Highlights & Metrics

- **Five-class EOG classification:** Up, Down, Left, Right, and Blink.
- **Real-time desktop GUI:** PyQt5 application (`Guitest.py`) with live detection readout.
- **Custom ML-ready dataset:** `eye_movement_ml_ready.csv` built from recorded EOG signals.
- **Full signal-to-decision pipeline:** Feature extraction (mean, std, max amplitude) feeding an SVM classifier.
- **Scope caveat:** `PROJECTS.md` flags the repository as a substantial custom EOG script but "a small two-file repository without a README or documented metrics".

## Tech Stack

- **Languages:** Python
- **Frameworks & Libraries:** PyQt5, NumPy, scikit-learn (SVM), pandas
- **Tools / Infrastructure:** Custom EOG dataset (`eye_movement_ml_ready.csv`), `Guitest.py` desktop app

## Links & Media

- Repository: https://github.com/Moharidy05/EOG-Signal_Processing
- Assets / Screenshots found: `project-eog.html` (legacy portfolio detail page with feature-extraction/GUI snippet); no images found

## Notes / Verification Needed

- **[VERIFY] No documented metrics:** The legacy page claims the dataset was "processed for high-accuracy training", but no accuracy, per-class scores, or dataset size appear anywhere; `PROJECTS.md` explicitly notes the two-file repo lacks a README and documented metrics. Measure and add them, or keep the project as a lower-tier entry.
- **[VERIFY] Cursor-control claim:** The old index card says the system is "for cursor control", while the detail page snippet only updates a label ("Detected: {direction}"). Confirm whether actual OS cursor movement was implemented or whether the GUI only visualises classification.
- **[VERIFY] Date range and role:** Neither is documented; listed as Completed/solo based on the portfolio presentation.
- **[VERIFY] Technology provenance:** The snippet shows `np.mean`, `np.std`, `np.max`, and `model.predict`, but SVM/scikit-learn, pandas, and the exact feature set are inferred from the displayed code and tags; confirm against the current repository.
