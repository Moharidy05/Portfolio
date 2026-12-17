---
title: "Signal Processing Framework"
slug: "signal-processing-framework"
tagline: "A from-scratch DSP workbench implementing recursive Cooley–Tukey FFT, DFT, FIR filter design, convolution, correlation, and quantization in Python."
domain: "Signal Processing | Desktop Tooling"
date_range: "Unknown [VERIFY]"
role: "Solo [VERIFY] — role not explicitly stated in sources"
status: "Completed"
tech_stack: ["Python", "NumPy", "Matplotlib", "Tkinter"]
repo_url: "https://github.com/Moharidy05/Digital-Signal-Processing"
featured: false
---

# Signal Processing Framework

> A NumPy-based desktop workbench that implements core digital signal processing algorithms by hand — FFT, DFT, FIR filters, convolution, and quantization — to expose the mathematics behind standard DSP tools.

## Overview & Problem

The project is a desktop application for the analysis, manipulation, and synthesis of digital signals. Rather than wrapping library routines, it implements core DSP algorithms such as FFT, convolution, and quantization from scratch to demonstrate a working understanding of the underlying mathematics. The legacy portfolio bundles it as a "Signal Processing Framework" with a Tkinter GUI; `PROJECTS.md` describes a menu-driven NumPy/Matplotlib signal framework.

## Architecture & Approach

- **Frequency domain.** Recursive **FFT (Cooley–Tukey decimation-in-time)** and an **O(N²) DFT** written manually. The FFT splits samples into even/odd halves recursively, applies twiddle factors `exp(-2πik/N)`, and combines them with butterfly operations.
- **Digital filtering.** A custom **FIR filter design** interface supporting **low-pass, high-pass, band-pass, and band-stop** responses with multiple windowing techniques.
- **Signal operations.** Time-domain convolution, correlation, signal quantization (bits/levels), and sampling-rate conversion.
- **Interface and plotting.** Signals are handled as NumPy arrays and visualised with Matplotlib; the legacy portfolio describes a Tkinter GUI (its meta title is "Signal Generator UI Framework") while `PROJECTS.md` calls it a menu-driven framework.

## Key Highlights & Metrics

- **From-scratch transforms:** Recursive Cooley–Tukey FFT plus an O(N²) DFT implemented manually.
- **Flexible FIR design:** Four filter types (low-pass, high-pass, band-pass, band-stop) with multiple windowing options.
- **Broad DSP coverage:** Time-domain convolution, correlation, quantization by bits/levels, and sampling-rate conversion.
- **No published benchmarks:** Accuracy, speed, or test coverage numbers are not documented; `PROJECTS.md` rates the scope as a small menu/tooling project.

## Tech Stack

- **Languages:** Python
- **Frameworks & Libraries:** NumPy, Matplotlib, Tkinter (per legacy portfolio)
- **Tools / Infrastructure:** Recursive FFT/DFT implementations, FIR filter design, menu-driven desktop workflow

## Links & Media

- Repository: https://github.com/Moharidy05/Digital-Signal-Processing
- Assets / Screenshots found: `project-signal.html` (legacy portfolio detail page containing the recursive FFT snippet); no images found

## Notes / Verification Needed

- **[VERIFY] Interface/toolkit conflict:** The legacy portfolio index and detail page describe a **Tkinter** desktop GUI (page meta title: "Signal Generator UI Framework"), while `PROJECTS.md` calls it "a menu-driven NumPy/Matplotlib signal framework ... a small menu/tooling project". Confirm whether the UI is Tkinter-based, console-menu-driven, or both.
- **[VERIFY] Scope rating:** `PROJECTS.md` lists it among borderline candidates ("useful, but currently a small menu/tooling project rather than an end-to-end system"); it is included here because it is a featured legacy portfolio case file. Decide whether to keep it as a lighter entry.
- **[VERIFY] Missing validation and metadata:** No tests, numerical-accuracy checks, or performance benchmarks are documented; date range and role are also unstated.
