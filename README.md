# 🩺 MediVision AI — AI-Powered Chest X-Ray Disease Detection System

<p align="center">
  <img src="frontend/src/assets/lung-illustration.jpg" alt="MediVision AI Conceptual Imaging" width="750" style="border-radius: 8px;" />
</p>

<p align="center">
  <a href="#-system-architecture"><img src="https://img.shields.io/badge/Architecture-ResNet50_Fine--Tuning-1E3A8A?style=for-the-badge&logo=tensorflow&logoColor=white" alt="ResNet50 Architecture" /></a>
  <a href="#-model-performance"><img src="https://img.shields.io/badge/Accuracy-98.09%25-0D9488?style=for-the-badge" alt="Accuracy" /></a>
  <a href="#-model-performance"><img src="https://img.shields.io/badge/ROC--AUC-0.9980-2563EB?style=for-the-badge" alt="ROC-AUC" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Frontend-React_19_|_TypeScript-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License" /></a>
</p>

> **MediVision AI** is an advanced, AI-assisted medical imaging research platform designed to classify frontal chest X-ray radiographs into **COVID-19**, **Normal**, and **Viral Pneumonia** categories. Built as a final-year Computer Vision and Deep Learning initiative, the system integrates a fine-tuned **ResNet50** residual neural network, real-time **Grad-CAM visual explainability**, a high-performance **FastAPI asynchronous backend**, a responsive **React 19 web workspace**, and an automated **clinical PDF report synthesizer**.

---

## 📑 Table of Contents

- [Overview & Motivation](#-overview--motivation)
- [Key Features](#-key-features)
- [Application Previews & Artifacts](#-application-previews--artifacts)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Machine Learning Model](#-machine-learning-model)
- [Model Performance & Evaluation](#-model-performance--evaluation)
- [Dataset Details](#-dataset-details)
- [Explainable AI (Grad-CAM)](#-explainable-ai-grad-cam)
- [Clinical PDF Report Generation](#-clinical-pdf-report-generation)
- [Installation & Quickstart](#-installation--quickstart)
- [Project Directory Structure](#-project-directory-structure)
- [Project Contributors & Developers](#-project-contributors--developers)
- [Acknowledgements](#-acknowledgements)
- [Academic Disclaimer](#-academic-disclaimer)

---

## 📌 Overview & Motivation

Chest radiography is one of the most widely performed clinical imaging examinations globally. However, rapid and accurate interpretation during high patient volumes or epidemiological outbreaks requires extensive expert radiological capacity.

**MediVision AI** explores the potential of convolutional transfer learning to deliver reliable, explainable preliminary screening support. By leveraging **ResNet50** pre-trained on ImageNet and fine-tuned on standardized pulmonary radiographs, the system:
1. Accurately identifies patterns associated with viral pulmonary infections and clear lungs.
2. Generates transparent gradient heatmaps that visualize anatomical regions influencing predictions.
3. Provides an accessible, production-grade clinical dashboard with configurable accessibility, theme preferences, and downloadable diagnostic summaries.

*Note: MediVision AI is developed strictly as an educational and academic screening prototype and is not certified for clinical diagnostic decision-making.*

---

## ✨ Key Features

- **Automated 3-Class Categorization:** Screens frontal radiographs for **COVID-19**, **Normal**, and **Viral Pneumonia**.
- **High-Accuracy ResNet50 Inference:** Achieves **98.09% accuracy** and **0.9980 ROC-AUC** across 1,518 test images.
- **Explainable AI (Grad-CAM):** Dynamic gradient-weighted class activation heatmaps highlighting pulmonary focus areas (`conv5_block3_out`).
- **Redesigned Clinical PDF Generator:** Generates a structured, publication-quality 2-page medical report with embedded X-ray images, probability breakdown, side-by-side Grad-CAM overlays, and disclaimer callouts.
- **Asynchronous FastAPI Engine:** Cached singleton model architecture delivering sub-second inference latency ($< 50\text{ ms}$).
- **Functional Settings Dashboard:** Complete control over interface themes (Light / Dark / System), prediction display flags, safety confirmations, and accessibility modes (Reduced Motion, High Contrast, Readability, and Font Scaling).
- **Responsive Workspace:** Type-safe React 19 client with file-based routing (TanStack Router), collapsible sidebar navigation, and interactive charts (Recharts).
- **Configurable Developer Profiles:** Dedicated "Meet the Developers" section in the About page highlighting authors, roles, and verified social links.

---

## 🖼️ Application Previews & Artifacts

| Clinical PDF Report (Page 1 – Overview & Prediction) | Clinical PDF Report (Page 2 – Explainability & Summary) |
| :---: | :---: |
| <img src="docs/screenshots/sample_report_page_1.png" alt="PDF Page 1" width="380"/> | <img src="docs/screenshots/sample_report_page_2.png" alt="PDF Page 2" width="380"/> |

> *Additional UI screenshots can be captured and placed in [`docs/screenshots/`](docs/screenshots/README.md) following local setup.*

---

## 🏗️ System Architecture

MediVision AI operates as a decoupled, multi-tier system connecting a modern reactive client with a high-throughput Python inference engine:

```mermaid
flowchart TD
    subgraph Client["Frontend Client (React 19 + TypeScript + Vite)"]
        UI["User Workspace (/analyze)"]
        Upload["Radiograph Upload (PNG/JPEG <= 20MB)"]
        SettingsCtx["Settings Context (Theme / Accessibility / View Flags)"]
        ResultsView["Prediction Results & Confidence Breakdown"]
        GradcamView["Interactive Grad-CAM Saliency Viewer"]
        PDFDownload["Two-Page Clinical PDF Download"]
    end

    subgraph Server["Backend API (FastAPI / Uvicorn)"]
        API["REST API Router (/api)"]
        PredictEndpoint["POST /api/predict"]
        ReportEndpoint["POST /api/report"]
        EvalEndpoint["GET /api/evaluation"]
        ModelInfoEndpoint["GET /api/model-info"]
    end

    subgraph Pipeline["Computer Vision & Model Pipeline"]
        Preprocess["Zero-Centered Preprocessing (tf.keras.applications.resnet50)"]
        ModelSingleton["Cached ResNet50 Architecture (ResNet50_final.keras)"]
        Inference["Forward Pass & Softmax Vector"]
        GradCAM["Grad-CAM Computation (Layer: conv5_block3_out)"]
        ReportLab["ReportLab PDF Synthesizer (NumberedCanvas)"]
    end

    UI --> Upload
    Upload -->|POST multipart/form-data| PredictEndpoint
    PredictEndpoint --> Preprocess
    Preprocess --> ModelSingleton
    ModelSingleton --> Inference
    Inference -->|Raw gradients & activations| GradCAM
    GradCAM -->|Heatmap & Overlay Base64 Data| PredictEndpoint
    PredictEndpoint -->|Analysis JSON + Base64 maps| ResultsView
    ResultsView --> GradcamView

    ResultsView -->|POST File + Prediction Payload| ReportEndpoint
    ReportEndpoint --> ReportLab
    ReportLab -->|Binary PDF Stream| PDFDownload

    EvalEndpoint --> MetricsSummary["model_comparison_summary.csv"]
    ModelInfoEndpoint --> ModelSingleton
    SettingsCtx --> UI
```

---

## 🛠️ Technology Stack

### Frontend Client
- **Framework & Runtime:** React 19, TypeScript 5.8
- **Build Tool:** Vite 8.1
- **Routing:** TanStack Router & TanStack Start (File-Based Routing)
- **Styling System:** Tailwind CSS v4, Radix UI Primitives, Lucide React
- **Visualization & Animation:** Recharts, Framer Motion
- **Toasts & Feedback:** Sonner

### Backend Service
- **Framework:** FastAPI, Uvicorn (ASGI Production Server)
- **Runtime:** Python 3.10 / 3.11
- **API Standards:** RESTful JSON, OpenAPI (Swagger UI), Multipart Form-Data

### Machine Learning & Computer Vision
- **Deep Learning Framework:** TensorFlow 2.x, Keras
- **Primary Model:** ResNet50 (Transfer Learning + Fine-Tuning)
- **Image Processing:** OpenCV (`cv2`), Pillow (`PIL`), NumPy
- **Explainability:** Grad-CAM (Target layer: `conv5_block3_out`)

### Document Synthesis
- **PDF Engine:** ReportLab 5.0 (Platypus Flowables, NumberedCanvas)

---

## 🧠 Machine Learning Model

- **Base Architecture:** ResNet50 (50-layer deep convolutional network with residual skip connections)
- **Input Dimensions:** $224 \times 224 \times 3$ RGB
- **Preprocessing:** Zero-centered ImageNet normalization (`tf.keras.applications.resnet50.preprocess_input`)
- **Output Layer:** Dense Softmax with 3 categorical probability outputs
- **Class Ordering:**
  $$\text{Classes} = [\text{"COVID"},\, \text{"Normal"},\, \text{"Viral Pneumonia"}]$$
- **Model Weights Path:** `models/ResNet50_final.keras`

---

## 📊 Model Performance & Evaluation

The model was comprehensively evaluated on **1,518 held-out test radiographs** from the COVID-19 Radiography Database:

### Overall Test Metrics
| Metric | Value | Interpretation |
| :--- | :---: | :--- |
| **Accuracy** | **98.09%** | 1,489 of 1,518 test images correctly classified |
| **Weighted Precision** | **98.10%** | Minimal false positive rate across all classes |
| **Weighted Recall** | **98.09%** | Minimal false negative rate across all classes |
| **Weighted F1-Score** | **98.08%** | Harmonic balance between precision and sensitivity |
| **ROC-AUC** | **0.9980** | Near-perfect discriminative power across decision thresholds |
| **Fine-Tuning Duration** | **79.19 min** | Convergence time across Stage 2 fine-tuning |

### Class-Wise Performance Breakdown
| Diagnostic Class | Precision | Recall (Sensitivity) | F1-Score | Test Samples (Support) |
| :--- | :---: | :---: | :---: | :---: |
| **COVID** | 98.85% | 94.49% | 96.62% | 363 |
| **Normal** | 98.06% | 99.12% | 98.59% | 1,020 |
| **Viral Pneumonia** | 96.43% | **100.00%** | 98.18% | 135 |
| **Macro Average** | 97.78% | 97.87% | 97.80% | 1,518 |
| **Weighted Average** | 98.10% | 98.09% | 98.08% | 1,518 |

### Confusion Matrix
$$\begin{pmatrix} 
343 & 20 & 0 \\
4 & 1011 & 5 \\
0 & 0 & 135 
\end{pmatrix}$$
*(Viral Pneumonia achieved zero false negatives: 135/135 detected).*

### Cross-Architecture Benchmark Comparison
ResNet50 was chosen as the operational backbone after rigorous benchmarking against four other deep architectures under identical training/validation/test splits:

| Architecture | Accuracy | Precision | Recall | F1-Score | ROC-AUC | Training Time | Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **ResNet50** | **98.09%** | **98.10%** | **98.09%** | **98.08%** | **0.9980** | **79.2 min** | **Primary Model (Selected)** |
| **Xception** | 96.44% | 96.45% | 96.44% | 96.41% | 0.9941 | 70.8 min | Evaluated Baseline |
| **MobileNetV2** | 95.92% | 95.92% | 95.92% | 95.92% | 0.9947 | 108.6 min | Evaluated Baseline |
| **DenseNet121** | 94.99% | 94.97% | 94.99% | 94.95% | 0.9880 | 105.6 min | Evaluated Baseline |
| **EfficientNetB0** | 93.28% | 93.95% | 93.28% | 93.41% | 0.9897 | 125.1 min | Historical Baseline |

---

## 📁 Dataset Details

- **Dataset Name:** COVID-19 Radiography Database (Kaggle)
- **Selected Classes:** COVID, Normal, Viral Pneumonia
- **Modality:** Frontal Chest X-Ray Radiographs (CXR)
- **Detailed Documentation:** See [`DATASET.md`](DATASET.md)

---

## 🔍 Explainable AI (Grad-CAM)

Deep neural networks are often critiqued as "black-box" models. To ensure transparency:
1. **Gradient Computation:** MediVision AI calculates gradients of the predicted class score with respect to feature maps in the final residual block (`conv5_block3_out`).
2. **Heatmap Generation:** Spatial weights are aggregated through global average pooling and passed through a ReLU activation to focus exclusively on features positively contributing to the category.
3. **Color Overlay:** The heatmap is upsampled to $224 \times 224$ and blended over the original radiograph via OpenCV using the JET colormap.
4. **Interactive Inspection:** The frontend provides side-by-side and segmented toggle modes (`Original`, `Heatmap`, `Overlay`).

---

## 📄 Clinical PDF Report Generation

MediVision AI generates a publication-quality **two-page medical AI report** matching the clinical dashboard aesthetic:
- **Page 1 (Analysis Overview):** Professional Navy/Teal header, patient and analysis metadata cards, aspect-ratio-preserved radiograph mounted on a dark frame, primary prediction classification, certainty level, and horizontal confidence meter.
- **Page 2 (Model Analysis & Explainability):** Rounded class probability tracks with individual percentage badges and "TOP" chips, side-by-side **Grad-CAM Saliency Overlay** visualization, automated technical summary, system verification credentials, and a prominent Medical Disclaimer box.
- **Automatic Pagination:** Custom `NumberedCanvas` renders dynamic "Page X of 2" indicators and subtle background research watermarks.

---

## 🚀 Installation & Quickstart

See [`SETUP.md`](SETUP.md) for full step-by-step instructions.

### 1. Backend Setup
```bash
# Clone the repository
git clone https://github.com/HimakarPisipati/Medivision-AI.git
cd Medivision-AI

# Create and activate virtual environment
python -m venv .venv
# Windows:
.venv\Scripts\Activate.ps1
# macOS/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### 2. Frontend Setup
```bash
# In a new terminal:
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📂 Project Directory Structure

See [`PROJECT_STRUCTURE.md`](PROJECT_STRUCTURE.md) for a comprehensive breakdown of all modules.

```
MediVision AI/
├── app/                  # FastAPI backend server & API endpoints
├── utils/                # Inference, preprocessing, Grad-CAM, and PDF generation
├── models/               # ResNet50 model weights (ResNet50_final.keras)
├── model_comparison/     # Benchmark evaluation CSVs and Colab research notebooks
├── notebooks/            # Exploratory analysis & training notebooks
├── docs/screenshots/     # UI captures and sample PDF report pages
├── frontend/             # React 19 + TypeScript + Vite web workspace
├── ARCHITECTURE.md       # Detailed technical architecture & Mermaid data flow
├── MODEL_DOCUMENTATION.md# ResNet50 specifications, training, and benchmarks
├── DATASET.md            # Dataset documentation and preprocessing guidelines
├── SETUP.md              # Installation and execution instructions
├── CHANGELOG.md          # Version history and milestone tracking
├── CONTRIBUTORS.md       # Project developer profiles and social links
├── ACKNOWLEDGEMENTS.md   # Academic, institutional, mentor, and library credits
└── requirements.txt      # Python dependencies
```

---

## 👥 Project Contributors & Developers

MediVision AI is engineered and maintained by:

1. **P.V.S.R.S.HIMAKAR** — Computer Vision / AI & ML / Project Development
   - [GitHub Profile](https://github.com/HimakarPisipati)
2. **PARTH PATHAK** — Computer Vision / AI & ML / Project Development
   - *Profile links can be updated in [`frontend/src/config/developers.ts`](frontend/src/config/developers.ts).*

See [`CONTRIBUTORS.md`](CONTRIBUTORS.md) for full profile details.

---

## 🎓 Acknowledgements

We express our gratitude to our university faculty, project supervisor, and the open-source community for guidance and foundational libraries. See [`ACKNOWLEDGEMENTS.md`](ACKNOWLEDGEMENTS.md) for the complete academic and institutional credits.

---

## ⚠️ Academic Disclaimer

**MediVision AI is an educational AI-assisted screening prototype developed for academic and research purposes. Its predictions are based on patterns learned from the training dataset and are not equivalent to a definitive medical diagnosis. This system is not a substitute for professional medical evaluation, diagnosis, or treatment. Always consult qualified healthcare professionals for medical advice.**

---

<p align="center">
  <sub>© 2026 MediVision AI · Built for Research. Designed with Care.</sub>
</p>
