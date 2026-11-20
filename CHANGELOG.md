# Changelog

All notable changes to **MediVision AI – AI-Powered Chest X-Ray Disease Detection System** are documented in this file.

---

## [2.1.0] - 2026-11-20

### Added
- **Functional Settings Dashboard (`/settings`):**
  - **Appearance Mode:** Working Light, Dark, and System Default theme switching with localStorage persistence and OS media listener.
  - **Prediction Display Flags:** Live toggles to show/hide model confidence percentage, all-class probability bars, and Grad-CAM visualizations.
  - **Result Detail Modes:** Option to switch between compact and detailed diagnostic findings view.
  - **Safety Confirmations:** Option to prompt user for confirmation before replacing an existing active radiograph analysis.
  - **Accessibility Suite:** Reduced motion mode (`MotionConfig` and CSS animation resets), high-contrast UI mode, increased text readability, and global font-size scaling (`compact`, `normal`, `large`).
  - **Client-Side Privacy Controls:** Safe clearing of local prediction history, local preferences, and factory default reset with confirmation modals.
  - **In-App Toast Notification Engine:** Master alert switch and selective filters for prediction completion, warnings, and success messages using `sonner`.
- **Meet the Developers Section (`/about`):**
  - Dedicated developer cards for **P.V.S.R.S.HIMAKAR** and **PARTH PATHAK**.
  - Professional role highlights, initials avatars, and configurable social profiles in `frontend/src/config/developers.ts`.
  - External link safety attributes (`rel="noopener noreferrer"`) and graceful disabled states for unconfigured URLs.
  - Active technology stack matrix detailing Python, TensorFlow, ResNet50, OpenCV, FastAPI, React 19, Vite, Tailwind CSS, and Framer Motion.
- **Redesigned Clinical PDF Generator (`utils/report_generator.py`):**
  - Complete architectural overhaul using ReportLab with custom `NumberedCanvas` for dynamic "Page X of 2" pagination.
  - Deep Navy (`#1E3A8A`) and Teal (`#0D9488`) header bar with patient ID, analysis ID, and live generation timestamps.
  - Mounted dark medical container for the uploaded frontal radiograph preserving aspect ratio without distortion.
  - Primary inference classification card with category status indicators and horizontal confidence meter bar.
  - Precision rounded class probability tracks with individual percentage badges and "TOP" indicator chips.
  - Side-by-side **Grad-CAM Saliency Overlay** visualization when Grad-CAM data is present, with graceful omission when absent.
  - Prominent gold-bordered Medical Disclaimer box and automated system authenticity cards.

### Changed
- Refactored `app/main.py` `/api/report` endpoint to forward Grad-CAM overlays and session identifiers to the PDF generator.
- Updated root TanStack Start router shell (`routes/__root.tsx`) to inject `SettingsProvider` and accessible `MotionConfig`.
- Refactored `frontend/src/components/layout/app-shell.tsx` to include Settings in the main navigation and topbar theme cycler.

---

## [2.0.0] - Historical Architecture Migration

### Added
- Migrated primary deep learning model from **EfficientNetB0** to **ResNet50** (`models/ResNet50_final.keras`).
- Achieved **98.09% test accuracy**, **98.10% precision**, and **0.9980 ROC-AUC** across 1,518 held-out test images.
- Transitioned application architecture from Streamlit to a decoupled **FastAPI + React 19 + TypeScript + Vite** stack.
- Built interactive Grad-CAM visual explainability engine targeting `conv5_block3_out`.
- Created benchmark evaluation endpoints (`/api/evaluation`, `/api/comparison`, `/api/model-info`).

---

## [1.0.0] - Initial Prototype

### Added
- Initial proof-of-concept chest X-ray classification prototype trained on the COVID-19 Radiography Database.
- Baseline transfer learning experiments utilizing EfficientNetB0.
- Exploratory data analysis notebooks and baseline Streamlit dashboard.

