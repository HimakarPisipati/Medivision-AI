# Project Structure

This document details the organization and responsibility of files and directories within the **MediVision AI** repository.

```
MediVision AI/
│
├── .gitignore                      # Git exclusion rules (virtual environments, caches, builds)
├── README.md                       # Main project presentation, architecture, and quickstart
├── ARCHITECTURE.md                 # System architecture, data flow diagrams, and component interactions
├── MODEL_DOCUMENTATION.md          # Technical specifications, ResNet50 training, and benchmarks
├── DATASET.md                      # Dataset origins, classes, and preprocessing protocols
├── SETUP.md                        # Step-by-step local installation and execution guide
├── CHANGELOG.md                    # Chronological record of major releases and migrations
├── CONTRIBUTORS.md                 # Project developers, roles, and profile configuration guide
├── ACKNOWLEDGEMENTS.md             # Academic, institutional, mentor, and open-source credits
├── LICENSE                         # MIT Open Source License
├── requirements.txt                # Python backend dependencies
│
├── app/                            # Backend REST API (FastAPI)
│   ├── __init__.py                 # Package marker
│   └── main.py                     # FastAPI server, endpoints, lifespan, and CORS configuration
│
├── utils/                          # Core Machine Learning & Processing Utilities
│   ├── predict.py                  # ResNet50 singleton loader and prediction inference functions
│   ├── preprocessing.py            # Image transformation and ImageNet zero-centered normalization
│   ├── gradcam.py                  # Gradient-weighted Class Activation Mapping engine
│   └── report_generator.py         # ReportLab 2-page clinical PDF report generator
│
├── models/                         # Trained Weights Directory
│   ├── ResNet50_final.keras        # Active production model weights (ResNet50)
│   └── README.md                   # Model placement and download guide
│
├── model_comparison/               # Experimental Benchmarks & Evaluation Assets
│   ├── model_comparison_summary.csv # Empirical benchmark metrics comparing 5 deep architectures
│   └── Dataset2_Baseline_Colab_Notebooks/ # Original Colab research notebooks
│
├── notebooks/                      # Development & Exploration Notebooks
│   ├── 01_eda.ipynb                # Exploratory data analysis
│   ├── 02_preprocessing.ipynb      # Preprocessing experimentation
│   ├── 03_model_training.ipynb     # ResNet50 training pipeline
│   └── 04_gradcam_visualization.ipynb # Grad-CAM explainability experiments
│
├── docs/                           # Documentation Assets
│   └── screenshots/                # UI interface captures and sample PDF report pages
│       ├── README.md               # Guide to capturing and placing UI screenshots
│       ├── sample_report_page_1.png # Sample redesigned PDF report (Page 1)
│       └── sample_report_page_2.png # Sample redesigned PDF report (Page 2)
│
└── frontend/                       # Web Client (React 19 + TypeScript + Vite)
    ├── package.json                # Frontend dependencies and npm scripts
    ├── vite.config.ts              # Vite & TanStack build configuration
    ├── tsconfig.json               # TypeScript configuration
    ├── public/                     # Static client assets (favicons, manifest)
    └── src/
        ├── api.ts                  # Axios client configuration
        ├── styles.css              # Custom Tailwind CSS v4 design tokens and accessibility styles
        ├── routeTree.gen.ts        # Auto-generated TanStack Router route tree
        ├── config/
        │   └── developers.ts       # Contributor metadata, names, roles, and social profile links
        ├── context/
        │   └── SettingsContext.tsx # React Context for global theme, display flags, and accessibility
        ├── hooks/
        │   ├── use-api.ts          # React Query hooks for health, evaluation, and model metadata
        │   └── useSettings.ts      # Custom hook exposing application preferences
        ├── utils/
        │   └── settingsStorage.ts  # LocalStorage preference persistence and corruption fallbacks
        ├── components/
        │   ├── layout/app-shell.tsx # Shell navigation, collapsible sidebar, and theme switcher
        │   ├── analysis/           # Image dropzone, prediction result cards, and Grad-CAM view
        │   ├── shared/common.tsx   # Reusable UI cards, backend status indicator, and disclaimers
        │   └── ui/                 # Radix UI primitives (Button, Dialog, Switch, Tooltip, Sonner)
        ├── features/
        │   ├── about-page.tsx      # About page with "Meet the Developers" and technology matrix
        │   ├── settings-page.tsx   # Comprehensive medical AI settings dashboard
        │   └── model-insights-page.tsx # Benchmark tables, confusion matrix, and architecture stats
        └── routes/
            ├── __root.tsx          # Root route wrapping SettingsProvider, MotionConfig, and AppShell
            ├── index.tsx           # Redirects to /dashboard
            ├── dashboard.tsx       # System overview route
            ├── analyze.tsx         # Diagnostic radiograph analysis route
            ├── model-insights.tsx  # Architectural evaluation route
            ├── about.tsx           # About the project route
            └── settings.tsx        # Application settings route
```

