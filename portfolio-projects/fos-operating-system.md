---
title: "FOS Operating System"
slug: "fos-operating-system"
tagline: "A modular C and Assembly operating-system project for Bochs with boot code, memory management, scheduling, traps, and a user environment."
domain: "Systems Programming | Operating Systems"
date_range: "Unknown [VERIFY]"
role: "Team [VERIFY] — repository history shows multiple contributors; individual subsystem ownership is not identified (PROJECTS.md describes it as a solo course project)"
status: "Completed"
tech_stack: ["C", "Assembly", "Perl", "GNU Make", "Bochs", "GDB"]
repo_url: "https://github.com/Moharidy05/FOS"
featured: true
---

# FOS Operating System

> A buildable emulator-based operating system that implements boot, scheduling, memory management, traps, and user-space runtime below the application layer.

## Overview & Problem

The project implements systems-level functionality below ordinary applications, where bootstrapping, CPU state, memory, process execution, and synchronisation must all work together. Its modules are organised as a buildable Bochs-emulated codebase rather than a standalone demonstration program, separating kernel internals, boot logic, libraries, configuration, and user programs while supporting debugging and modern GCC builds. The repository tracks **253 source, build, emulation, and configuration artifacts** across `boot`, `kern`, `lib`, `conf`, and `user`.

## Architecture & Approach

- **Boot (`boot/`).** Assembly and C boot code transfers control from the emulator's firmware into the kernel.
- **Kernel (`kern/`).** Separates command and console handling, CPU and scheduler logic, memory and heap management, process and user-environment support, traps and system calls, and concurrency primitives such as synchronisation.
- **Libraries and user programs (`lib/`, `user/`).** User-side runtime facilities and user programs built on top of the kernel services.
- **Tests (`kern/tests/`).** Targeted kernel tests covering commands, dynamic allocation, heap behaviour, priorities, scheduling, and working sets.
- **Build and emulation.** GNU Make fragments, linker scripts, Perl build tooling, Bochs configuration pair (normal and debugging execution), BIOS/VGA emulator artifacts, and an Eclipse/Make/GDB toolchain. A note addresses porting the project to modern GCC.

## Key Highlights & Metrics

- **Kernel subsystems:** Boot code, context switching, scheduling, priority management, paging, heap and working-set management, traps, system calls, and synchronisation primitives.
- **Targeted kernel tests:** Dedicated tests for commands, dynamic allocation, heap behaviour, priorities, scheduling, and working sets.
- **Emulator-first debugging workflow:** Bochs normal and debug configurations plus GDB/build configuration for low-level inspection.
- **Repository scale:** 253 tracked source, build, emulation, and configuration artifacts.
- **Portability work:** Notes and build updates addressing the port to modern GCC.

## Tech Stack

- **Languages:** C, Assembly, Perl
- **Frameworks & Libraries:** Kernel and user-space modules; no application framework
- **Tools / Infrastructure:** GNU Make, Bochs, GDB, linker scripts, BIOS/VGA emulator assets, Eclipse toolchain

## Links & Media

- Repository: https://github.com/Moharidy05/FOS
- Assets / Screenshots found: `root_portfolio-projects_fos-operating-system.md` (existing project notes); no screenshots, boot logs, or demo media found in local sources

## Notes / Verification Needed

- **[VERIFY] Role conflict:** `PROJECTS.md` says "Completed; Solo course project", while the existing project notes say "Team (repository history shows multiple contributors; individual subsystem ownership is not identified)". Resolve by checking commit authorship before publishing; if solo, update the role here and ignore the team note.
- **[VERIFY] Date range missing:** No start/end dates appear in the local sources.
- **[VERIFY] Repository layout and metrics:** The 253-artifact count comes from `PROJECTS.md`; the finer `boot/`, `kern/`, `lib/`, `user/` breakdown and test list come from the existing notes. Confirm both against the current repository head.
- **[VERIFY] No live demo:** An emulator run guide (commands to launch Bochs with the bundled config) would strengthen the project page.
