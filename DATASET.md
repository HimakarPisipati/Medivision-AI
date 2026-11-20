# Dataset Documentation

## 1. Dataset Origin

MediVision AI is trained and evaluated on the **COVID-19 Radiography Database**, a publicly accessible, peer-reviewed medical imaging dataset curated by an international research consortium from Qatar University (Doha, Qatar), the University of Dhaka (Bangladesh), and medical collaborators.

- **Primary Source:** [Kaggle COVID-19 Radiography Database](https://www.kaggle.com/datasets/tawsifurrahman/covid19-radiography-database)
- **Publication Citation:** Chowdhury, M. E., Rahman, T., Khandakar, A., et al. "Can AI help in screening Viral and COVID-19 pneumonia?" *IEEE Access*, Vol. 8, 2020.
- **Modality:** Frontal Chest X-Ray Radiographs (CXR) in PNG format.

---

## 2. Target Classification Categories

The dataset includes multiple chest pathology categories. For MediVision AI, three clinically significant classes were selected:

1. **COVID-19 (`COVID`):** Bilateral pulmonary opacities, consolidations, and ground-glass patterns typical of SARS-CoV-2 viral pneumonia.
2. **Normal (`Normal`):** Clear pulmonary fields with no visible consolidations, effusions, or focal lesions.
3. **Viral Pneumonia (`Viral Pneumonia`):** Interstitial lung infections caused by non-COVID viral pathogens (e.g., influenza, RSV).

---

## 3. Data Split & Organization

The curated subset was split into training, validation, and held-out test sets to evaluate generalizability:

- **Input Dimension:** Grayscale and RGB radiographs resized to $224 \times 224 \times 3$.
- **Test Set Size:** 1,518 held-out radiographs:
  - `COVID`: 363 images
  - `Normal`: 1,020 images
  - `Viral Pneumonia`: 135 images

---

## 4. Preprocessing Pipeline

During training and inference, identical preprocessing is enforced:

1. **Aspect Ratio Preservation & Resizing:** Radiographs are normalized to $224 \times 224$ pixels.
2. **Channel Standardization:** Converted to 3-channel RGB representation.
3. **ImageNet Mean Centering:** Preprocessed using:
   ```python
   tf.keras.applications.resnet50.preprocess_input(img_array)
   ```
   This zeroes the channel means with respect to ImageNet statistics without ad-hoc scaling.

---

## 5. Ethical Considerations & Limitations

- **Dataset Bias:** Radiographs originated from diverse hospital sources with varying acquisition hardware, patient positioning, and contrast levels.
- **Academic Scope:** The dataset serves as a benchmark for computer vision research and is not certified for direct diagnostic deployment.

