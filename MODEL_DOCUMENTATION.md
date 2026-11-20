# ResNet50 Model Documentation

## 1. Model Overview

**MediVision AI** employs a fine-tuned **ResNet50** convolutional neural network as its primary classification engine. The model was trained to screen frontal chest radiographs for three distinct clinical categories:

1. **COVID**
2. **Normal**
3. **Viral Pneumonia**

---

## 2. Model Specifications

| Parameter | Specification |
| :--- | :--- |
| **Base Architecture** | ResNet50 (Residual Network with 50 layers) |
| **Origin Weights** | Pre-trained on ImageNet (Transfer Learning) |
| **Input Dimensions** | $224 \times 224 \times 3$ (RGB) |
| **Target Output Classes** | 3 (`["COVID", "Normal", "Viral Pneumonia"]`) |
| **Classification Layer** | Dense Softmax Activation |
| **Explainability Layer** | `conv5_block3_out` (Final convolutional block) |
| **Runtime Framework** | TensorFlow 2.x / Keras |
| **Production Model Path** | `models/ResNet50_final.keras` |

---

## 3. Training & Fine-Tuning Strategy

The model was developed through a two-stage transfer learning protocol on the COVID-19 Radiography Database:

### Stage 1: Feature Extraction
- The pre-trained ResNet50 convolutional base was frozen to preserve generic feature detectors (edges, textures, shapes).
- Custom top classification layers were trained with a moderate learning rate using the Adam optimizer:
  - Global Average Pooling 2D (`GlobalAveragePooling2D`)
  - Batch Normalization & Dropout (for regularization)
  - Dense Softmax output layer ($3$ units)

### Stage 2: Fine-Tuning
- The top residual blocks of ResNet50 were unfrozen.
- The network was fine-tuned end-to-end with a low learning rate ($10^{-5}$) to adapt high-level convolutional filters to pulmonary opacities, consolidations, and ground-glass patterns.
- Total fine-tuning time: **79.19 minutes**.

---

## 4. Quantitative Evaluation on Test Set (1,518 Images)

The evaluation was performed on a held-out test split of 1,518 radiographs:

### 4.1 Overall Metrics
- **Overall Accuracy:** `98.09%` (1,489 / 1,518 images correct)
- **Weighted Precision:** `98.10%`
- **Weighted Recall:** `98.09%`
- **Weighted F1-Score:** `98.08%`
- **ROC-AUC (Area Under Curve):** `0.9980`

### 4.2 Class-Wise Breakdown
| Diagnostic Class | Precision | Recall | F1-Score | Support (Samples) |
| :--- | :---: | :---: | :---: | :---: |
| **COVID** | 98.85% | 94.49% | 96.62% | 363 |
| **Normal** | 98.06% | 99.12% | 98.59% | 1,020 |
| **Viral Pneumonia** | 96.43% | **100.00%** | 98.18% | 135 |
| **Macro Average** | 97.78% | 97.87% | 97.80% | 1,518 |
| **Weighted Average** | 98.10% | 98.09% | 98.08% | 1,518 |

### 4.3 Confusion Matrix
$$\begin{pmatrix} 
343 & 20 & 0 \\
4 & 1011 & 5 \\
0 & 0 & 135 
\end{pmatrix}$$

- Row 0 (Actual COVID): 343 detected, 20 misclassified as Normal, 0 as Viral Pneumonia.
- Row 1 (Actual Normal): 1,011 detected, 4 misclassified as COVID, 5 as Viral Pneumonia.
- Row 2 (Actual Viral Pneumonia): **135 detected (100.0% sensitivity)**, 0 false negatives.

---

## 5. Comparative Architecture Benchmarks

ResNet50 was chosen as the operational backbone for MediVision AI following empirical benchmarking across five deep architectures under identical training, validation, and test splits:

| Model Architecture | Accuracy | Precision | Recall | F1-Score | ROC-AUC | Training Time | Selection Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **ResNet50** | **98.09%** | **98.10%** | **98.09%** | **98.08%** | **0.9980** | **79.2 min** | **Primary Model (Selected)** |
| **Xception** | 96.44% | 96.45% | 96.44% | 96.41% | 0.9941 | 70.8 min | Evaluated Baseline |
| **MobileNetV2** | 95.92% | 95.92% | 95.92% | 95.92% | 0.9947 | 108.6 min | Evaluated Baseline |
| **DenseNet121** | 94.99% | 94.97% | 94.99% | 94.95% | 0.9880 | 105.6 min | Evaluated Baseline |
| **EfficientNetB0** | 93.28% | 93.95% | 93.28% | 93.41% | 0.9897 | 125.1 min | Historical Baseline |

---

## 6. Preprocessing & Inference Protocol

To maintain complete consistency between training and inference:

1. **Format Validation:** Accept PNG, JPG, or JPEG images $\le 20\text{ MB}$.
2. **Resizing:** Bilinear interpolation to $224 \times 224 \times 3$.
3. **Normalization:** Input array passed through:
   ```python
   from tensorflow.keras.applications.resnet50 import preprocess_input
   x = preprocess_input(x)
   ```
4. **Softmax Extraction:** Produces categorical probabilities for `COVID`, `Normal`, and `Viral Pneumonia`.
5. **Threshold Verification:** If highest confidence $< 60.0\%$, a clinical caution flag is attached to advise secondary verification.

