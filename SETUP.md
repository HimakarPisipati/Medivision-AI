# Installation and Setup Guide

This guide walks you through setting up and running **MediVision AI** locally on your workstation.

---

## 1. System Requirements

- **Operating System:** Windows 10/11, macOS, or Linux.
- **Python:** Python 3.10 or 3.11 recommended (TensorFlow compatibility).
- **Node.js:** Node.js 18.x or 20.x LTS with `npm` (v9+).
- **Hardware:**
  - Minimum: 8 GB RAM, multi-core CPU.
  - Recommended: 16 GB RAM with dedicated NVIDIA GPU (CUDA-enabled) for faster model inference.

---

## 2. Model Weight Verification

Ensure the trained ResNet50 model weights file exists in the `models/` directory:

```
models/ResNet50_final.keras
```

If you do not have the weights file, place your trained Keras model into the `models/` directory with the exact filename `ResNet50_final.keras`.

---

## 3. Backend Setup (FastAPI & Python)

### Step 3.1: Open a Terminal & Navigate to Project Root
```bash
cd "d:/work/college work/others/projects/MediVision AI"
```

### Step 3.2: Create and Activate Virtual Environment
- **Windows (PowerShell):**
  ```powershell
  python -m venv .venv
  .venv\Scripts\Activate.ps1
  ```
- **macOS / Linux:**
  ```bash
  python3 -m venv .venv
  source .venv/bin/activate
  ```

### Step 3.3: Install Dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### Step 3.4: Launch the FastAPI Backend Server
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

- **API Documentation (Swagger UI):** [http://localhost:8000/docs](http://localhost:8000/docs)
- **Health Check:** [http://localhost:8000/api/health](http://localhost:8000/api/health)

---

## 4. Frontend Setup (React 19 & Vite)

### Step 4.1: Open a Second Terminal & Navigate to `frontend/`
```bash
cd "d:/work/college work/others/projects/MediVision AI/frontend"
```

### Step 4.2: Install Frontend Dependencies
```bash
npm install
```

### Step 4.3: Configure Environment Variables
Verify or edit `frontend/.env` to point to the backend server:
```ini
VITE_API_BASE_URL=http://localhost:8000
```

### Step 4.4: Start the Frontend Development Server
```bash
npm run dev
```

The application will be accessible at:
[http://localhost:5173](http://localhost:5173) (or the port indicated in your console).

---

## 5. Running Automated Tests

### Run Frontend Unit Tests
```bash
cd frontend
npm test
```

### Run Production Build Check
```bash
cd frontend
npm run build
```

---

## 6. Common Troubleshooting

| Issue | Resolution |
| :--- | :--- |
| **Model weights not found** | Verify that `models/ResNet50_final.keras` exists. The backend logs will indicate degraded status if weights are missing. |
| **Port 8000 already in use** | Start uvicorn on another port (e.g., `--port 8001`) and update `VITE_API_BASE_URL` in `frontend/.env`. |
| **CORS errors in browser** | The FastAPI backend has CORS enabled for all origins (`*`) by default. Verify that the backend is actively running. |
| **PDF Generation error** | Ensure `reportlab` and `Pillow` are installed in the virtual environment. Verify `reportlab` version via `python -c "import reportlab; print(reportlab.__version__)"`. |

