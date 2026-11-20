# MediVision AI Architecture

## 1. System Overview

MediVision AI operates as a decoupled, multi-tier system uniting a high-performance deep learning inference service with a modern clinical web workspace:

- **Frontend Client:** React 19 + TypeScript web application built with Vite and TanStack Router.
- **Backend API:** Python FastAPI application serving asynchronous REST endpoints and managing cached model inference.
- **Inference Backbone:** 50-layer deep residual neural network (`ResNet50`) fine-tuned for three-class pulmonary radiograph classification.
- **Explainability Engine:** Gradient-weighted Class Activation Mapping (Grad-CAM) targeting the final convolutional block (`conv5_block3_out`).
- **Reporting Engine:** ReportLab-based clinical PDF synthesizer generating downloadable two-page medical analysis reports.

---

## 2. End-to-End Architectural Dataflow

```mermaid
flowchart TD
    subgraph Client["Frontend Client (React 19 + TypeScript)"]
        UI["User Interface (/analyze)"]
        Upload["File Validation (PNG/JPEG <= 20MB)"]
        SettingsCtx["Settings Context (Theme / Accessibility / View Flags)"]
        ResultsView["Prediction Results & Probabilities"]
        GradcamView["Interactive Grad-CAM Viewer"]
        PDFDownload["PDF Report Download"]
    end

    subgraph Server["Backend Service (FastAPI / Uvicorn)"]
        API["FastAPI REST Endpoints (/api)"]
        PredictEndpoint["POST /api/predict"]
        ReportEndpoint["POST /api/report"]
        EvalEndpoint["GET /api/evaluation"]
        ModelInfoEndpoint["GET /api/model-info"]
    end

    subgraph Pipeline["Computer Vision & Inference Pipeline"]
        Preprocess["Preprocessing: Resize to 224x224x3 & ImageNet Normalization"]
        ModelSingleton["Cached ResNet50 Model (ResNet50_final.keras)"]
        Inference["Forward Pass & Softmax Categorization"]
        GradCAM["Grad-CAM Saliency Computation (conv5_block3_out)"]
        ReportLab["ReportLab PDF Synthesizer (NumberedCanvas)"]
    end

    subgraph Data["Dataset & Benchmark Sources"]
        KaggleData["COVID-19 Radiography Database"]
        MetricsSummary["model_comparison_summary.csv"]
    end

    UI --> Upload
    Upload -->|POST multipart/form-data| PredictEndpoint
    PredictEndpoint --> Preprocess
    Preprocess --> ModelSingleton
    ModelSingleton --> Inference
    Inference -->|Raw feature activations| GradCAM
    GradCAM -->|Heatmap & Overlay Base64| PredictEndpoint
    PredictEndpoint -->|Analysis JSON + Base64 maps| ResultsView
    ResultsView --> GradcamView

    ResultsView -->|POST File + Prediction Payload| ReportEndpoint
    ReportEndpoint --> ReportLab
    ReportLab -->|Binary Stream %PDF-1.4| PDFDownload

    EvalEndpoint --> MetricsSummary
    ModelInfoEndpoint --> ModelSingleton
    SettingsCtx --> UI
```

---

## 3. Component Breakdown

### 3.1 Frontend Architecture (`frontend/`)
- **State & Routing:** TanStack Router provides file-based routing (`routes/dashboard.tsx`, `routes/analyze.tsx`, `routes/model-insights.tsx`, `routes/about.tsx`, `routes/settings.tsx`).
- **Settings & Context:** `SettingsContext.tsx` handles real-time application-wide reactive settings (Light/Dark/System theme, confidence display toggles, probability bar display, Grad-CAM switches, high-contrast, text readability, and font sizing).
- **Communication:** Axios client communicating with the FastAPI backend over configured `VITE_API_BASE_URL` (defaults to `http://localhost:8000`).

### 3.2 FastAPI Backend (`app/main.py`)
- **Lifespan Management:** Uses FastAPI `lifespan` context manager to load the trained Keras model into memory once at startup using a thread-safe singleton cache.
- **Endpoints:**
  - `GET /api/health`: Health status and model readiness.
  - `GET /api/model-info`: Architectural hyperparameters and verified benchmarks.
  - `GET /api/evaluation`: Genuine test-set performance metrics and confusion matrix.
  - `GET /api/comparison`: Cross-architectural benchmarks across 5 deep models.
  - `POST /api/predict`: Runs ResNet50 inference and Grad-CAM generation.
  - `POST /api/report`: Produces publication-quality two-page clinical PDF report.

### 3.3 Deep Learning Model Pipeline (`utils/predict.py`, `utils/preprocessing.py`)
- **Standard Input Size:** $224 \times 224 \times 3$ RGB.
- **Normalization:** `tf.keras.applications.resnet50.preprocess_input` converts pixel intensities to zero-centered ImageNet means.
- **Inference Output:** Softmax probability vector across:
  $$\text{Classes} = [\text{"COVID"},\, \text{"Normal"},\, \text{"Viral Pneumonia"}]$$

### 3.4 Grad-CAM Visual Explainability (`utils/gradcam.py`)
- Computes the gradient of the winning class score $y^c$ with respect to the feature map activations $A^k$ of the final convolutional layer:
  $$\alpha_k^c = \frac{1}{Z} \sum_{i} \sum_{j} \frac{\partial y^c}{\partial A_{i,j}^k}$$
- Projects weighted feature maps through a ReLU activation to generate a coarse 2D localization heatmap, which is upsampled and blended over the input radiograph using OpenCV (`cv2.applyColorMap(..., cv2.COLORMAP_JET)`).

### 3.5 PDF Report Synthesizer (`utils/report_generator.py`)
- Utilizes ReportLab's `SimpleDocTemplate` coupled with a custom two-pass `NumberedCanvas`.
- Implements custom Platypus Flowables (`SectionHeading`, `ProbabilityRow`) and dark medical image mounting containers to ensure exact two-page layout without overflow.

