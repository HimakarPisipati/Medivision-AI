import os
import datetime
import uuid
import base64
from io import BytesIO
from typing import Optional, List, Dict, Any, Union

from reportlab.lib.pagesizes import letter
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Image as RLImage,
    Table,
    TableStyle,
    KeepTogether,
    PageBreak,
    Flowable,
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.graphics.shapes import Drawing, Rect
from reportlab.pdfgen import canvas
from PIL import Image as PILImage

# ----------------------------------------------------------------------
# Color Palette & Tokens matching MediVision AI Design
# ----------------------------------------------------------------------
PRIMARY_NAVY = colors.HexColor('#1E3A8A')    # Deep brand blue
SECONDARY_BLUE = colors.HexColor('#2563EB')  # Interactive / accent blue
TEAL_ACCENT = colors.HexColor('#0D9488')     # Clinical teal accent
LIGHT_BG = colors.HexColor('#F8FAFC')        # Clean background tint
CARD_BG = colors.HexColor('#FFFFFF')         # Clean card surface
BORDER_COLOR = colors.HexColor('#E2E8F0')    # Subtle structure borders
BORDER_DARK = colors.HexColor('#CBD5E1')     # Emphasized border
TEXT_PRIMARY = colors.HexColor('#0F172A')    # Slate 900
TEXT_SECONDARY = colors.HexColor('#475569')  # Slate 600
TEXT_MUTED = colors.HexColor('#64748B')      # Slate 500

# Diagnostic class accents
COLOR_COVID = colors.HexColor('#EF4444')     # High clinical attention
COLOR_NORMAL = colors.HexColor('#10B981')    # Unremarkable / clear
COLOR_PNEUMONIA = colors.HexColor('#F59E0B') # Secondary warning tint

CLASSES = ['COVID', 'Normal', 'Viral Pneumonia']

def get_class_color(predicted_class: str):
    if predicted_class == 'COVID':
        return COLOR_COVID
    elif predicted_class == 'Viral Pneumonia':
        return COLOR_PNEUMONIA
    return COLOR_NORMAL


# ----------------------------------------------------------------------
# Numbered Canvas for Total Page Count, Header, Footer & Watermark
# ----------------------------------------------------------------------
class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute and display exact total page count,
    render consistent professional headers, footers, and subtle watermarks.
    """
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, total_pages: int):
        self.saveState()
        page_w, page_h = letter

        # 1. Subtle, Elegant Watermark (Very faint slate, angled)
        self.saveState()
        self.setFont("Helvetica-Bold", 44)
        self.setFillColor(colors.Color(0.12, 0.23, 0.54, alpha=0.03))
        self.translate(page_w / 2.0, page_h / 2.0)
        self.rotate(45)
        self.drawCentredString(0, 0, "MEDIVISION AI · RESEARCH")
        self.restoreState()

        # 2. Header
        header_height = 80
        # Top Header Bar Background (Navy with bottom teal accent strip)
        self.setFillColor(PRIMARY_NAVY)
        self.rect(0, page_h - header_height, page_w, header_height, fill=1, stroke=0)
        self.setFillColor(TEAL_ACCENT)
        self.rect(0, page_h - header_height - 3, page_w, 3, fill=1, stroke=0)

        # Brand Title Left
        self.setFillColor(colors.white)
        self.setFont("Helvetica-Bold", 19)
        self.drawString(40, page_h - 36, "MediVision")
        self.setFillColor(colors.HexColor('#38BDF8')) # Sky blue AI text
        self.drawString(140, page_h - 36, "AI")

        self.setFillColor(colors.HexColor('#E2E8F0'))
        self.setFont("Helvetica", 8.5)
        self.drawString(40, page_h - 52, "Intelligent Imaging · ResNet50 Pulmonary Screening")

        # Header Right - Document Type & Timestamp
        self.setFillColor(colors.white)
        self.setFont("Helvetica-Bold", 10.5)
        self.drawRightString(page_w - 40, page_h - 35, "CLINICAL AI ANALYSIS REPORT")

        timestamp_str = datetime.datetime.now().strftime("%d %b %Y | %I:%M %p")
        self.setFillColor(colors.HexColor('#94A3B8'))
        self.setFont("Helvetica", 8)
        self.drawRightString(page_w - 40, page_h - 50, f"Generated: {timestamp_str}")

        # Header Badge
        badge_text = f"PAGE {self._pageNumber} OF {total_pages}"
        self.setFillColor(colors.HexColor('#1E293B'))
        self.rect(page_w - 105, page_h - 70, 65, 13, fill=1, stroke=0)
        self.setFillColor(colors.HexColor('#38BDF8'))
        self.setFont("Helvetica-Bold", 6.8)
        self.drawCentredString(page_w - 72.5, page_h - 66, badge_text)

        # 3. Footer
        footer_y = 26
        self.setStrokeColor(BORDER_COLOR)
        self.setLineWidth(0.75)
        self.line(40, footer_y + 16, page_w - 40, footer_y + 16)

        self.setFont("Helvetica", 7.5)
        self.setFillColor(TEXT_MUTED)
        self.drawString(40, footer_y, "MediVision AI · AI-Powered Chest X-Ray Disease Detection System")

        page_str = f"Page {self._pageNumber} of {total_pages}"
        self.drawRightString(page_w - 40, footer_y, page_str)

        self.setFont("Helvetica-Oblique", 6.8)
        self.setFillColor(colors.HexColor('#94A3B8'))
        self.drawCentredString(page_w / 2.0, footer_y - 9, "Educational & Research Prototype · Not for Definitive Medical Diagnosis")

        self.restoreState()


# ----------------------------------------------------------------------
# Custom Flowables for Polish: Section Headings, Bars & Indicators
# ----------------------------------------------------------------------
class SectionHeading(Flowable):
    """
    Renders a clean section header with a teal accent bar on the left.
    """
    def __init__(self, title: str, subtitle: Optional[str] = None, width: float = 512):
        super().__init__()
        self.title = title
        self.subtitle = subtitle
        self.width = width
        self.height = 20 if not subtitle else 27

    def wrap(self, availWidth, availHeight):
        return self.width, self.height

    def draw(self):
        self.canv.saveState()
        # Teal left marker
        self.canv.setFillColor(TEAL_ACCENT)
        self.canv.roundRect(0, self.height - 15, 3.5, 13, 1.5, fill=1, stroke=0)

        # Title
        self.canv.setFont("Helvetica-Bold", 10.5)
        self.canv.setFillColor(TEXT_PRIMARY)
        self.canv.drawString(9, self.height - 13, self.title)

        # Subtitle if present
        if self.subtitle:
            self.canv.setFont("Helvetica", 7.5)
            self.canv.setFillColor(TEXT_MUTED)
            self.canv.drawString(9, self.height - 24, self.subtitle)

        # Subtle rule line across
        self.canv.setStrokeColor(BORDER_COLOR)
        self.canv.setLineWidth(0.5)
        line_y = self.height - 15 if not self.subtitle else self.height - 26
        self.canv.line(9 + len(self.title) * 6.5 + 10, line_y, self.width, line_y)

        self.canv.restoreState()


class ProbabilityRow(Flowable):
    """
    High-precision class probability bar row with badge and percentage.
    """
    def __init__(self, label: str, prob: float, is_highest: bool, width: float = 512):
        super().__init__()
        self.label = label
        self.prob = max(0.0, min(1.0, prob))
        self.is_highest = is_highest
        self.width = width
        self.height = 18

    def wrap(self, availWidth, availHeight):
        return self.width, self.height

    def draw(self):
        self.canv.saveState()
        pct_text = f"{self.prob * 100:.2f}%"

        # Label
        self.canv.setFont("Helvetica-Bold" if self.is_highest else "Helvetica", 8.5)
        self.canv.setFillColor(PRIMARY_NAVY if self.is_highest else TEXT_PRIMARY)
        self.canv.drawString(4, 5, self.label)

        # Bar track
        bar_x = 115
        bar_w = 310
        bar_h = 8
        bar_y = 5

        # Background track
        self.canv.setFillColor(colors.HexColor('#F1F5F9'))
        self.canv.roundRect(bar_x, bar_y, bar_w, bar_h, 2.5, fill=1, stroke=0)

        # Fill track
        fill_w = max(4, bar_w * self.prob)
        bar_color = get_class_color(self.label) if self.is_highest else colors.HexColor('#94A3B8')
        self.canv.setFillColor(bar_color)
        self.canv.roundRect(bar_x, bar_y, fill_w, bar_h, 2.5, fill=1, stroke=0)

        # Value text
        self.canv.setFont("Helvetica-Bold" if self.is_highest else "Helvetica", 8.5)
        self.canv.setFillColor(TEXT_PRIMARY)
        self.canv.drawRightString(bar_x + bar_w + 50, 5, pct_text)

        # Selected badge
        if self.is_highest:
            badge_x = bar_x + bar_w + 56
            self.canv.setFillColor(colors.HexColor('#EFF6FF'))
            self.canv.roundRect(badge_x, 3.5, 18, 10, 2, fill=1, stroke=0)
            self.canv.setFont("Helvetica-Bold", 6)
            self.canv.setFillColor(SECONDARY_BLUE)
            self.canv.drawString(badge_x + 2.5, 6, "TOP")

        self.canv.restoreState()


# ----------------------------------------------------------------------
# PDF Generation Core
# ----------------------------------------------------------------------
def generate_pdf_report(
    image_file: Any,
    predicted_class: str,
    confidence: float,
    probabilities: List[float],
    inference_time: float,
    gradcam_overlay: Optional[Union[str, bytes, PILImage.Image]] = None,
    analysis_id: Optional[str] = None,
    patient_id: Optional[str] = None
) -> bytes:
    """
    Generates a premium, publication-quality 2-page medical AI analysis report.
    Compatible with the existing MediVision AI prediction pipeline and FastAPI server.
    """
    buffer = BytesIO()
    
    # 512 pt printable width (8.5 * 72 - 50*2 = 612 - 100 = 512 pt)
    printable_width = 512
    doc = SimpleDocTemplate(
        buffer,
        pagesize=letter,
        leftMargin=50,
        rightMargin=50,
        topMargin=90,    # Clears 80pt header + 10pt breathing room
        bottomMargin=42  # Clears footer
    )

    styles = getSampleStyleSheet()
    normal_style = ParagraphStyle(
        name='NormalDark',
        fontName='Helvetica',
        fontSize=8,
        leading=11.5,
        textColor=TEXT_SECONDARY
    )
    bold_label = ParagraphStyle(
        name='BoldLabel',
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10.5,
        textColor=TEXT_PRIMARY
    )
    val_style = ParagraphStyle(
        name='ValStyle',
        fontName='Helvetica',
        fontSize=8,
        leading=10.5,
        textColor=TEXT_SECONDARY
    )

    Story = []
    temp_files_to_cleanup = []

    # 1. Identifiers
    safe_patient_id = patient_id or f"PT-{str(uuid.uuid4())[:8].upper()}"
    safe_analysis_id = analysis_id or f"ANX-{datetime.datetime.now().strftime('%Y%m%d%H%M')}"
    timestamp_display = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S UTC")

    # ==================================================================
    # PAGE 1: ANALYSIS OVERVIEW
    # ==================================================================

    # A. Metadata Cards Table
    meta_data = [
        [
            Paragraph("<b>Patient Identifier:</b>", bold_label),
            Paragraph(safe_patient_id, val_style),
            Paragraph("<b>Analysis Record ID:</b>", bold_label),
            Paragraph(safe_analysis_id, val_style)
        ],
        [
            Paragraph("<b>Diagnostic Model:</b>", bold_label),
            Paragraph("ResNet50 (Fine-Tuned)", val_style),
            Paragraph("<b>Input Resolution:</b>", bold_label),
            Paragraph("224 × 224 × 3 (RGB)", val_style)
        ],
        [
            Paragraph("<b>Inference Latency:</b>", bold_label),
            Paragraph(f"{inference_time * 1000.0:.1f} ms", val_style),
            Paragraph("<b>Capture Timestamp:</b>", bold_label),
            Paragraph(timestamp_display, val_style)
        ]
    ]

    meta_table = Table(meta_data, colWidths=[110, 146, 115, 141])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 0.75, BORDER_COLOR),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    Story.append(meta_table)
    Story.append(Spacer(1, 10))

    # B. Input Chest X-Ray Section
    Story.append(SectionHeading("INPUT CHEST RADIOGRAPH", "Standardized frontal radiograph processed via ImageNet normalization", width=printable_width))
    Story.append(Spacer(1, 6))

    # Save and embed uploaded image
    pil_img = None
    try:
        if isinstance(image_file, (str, bytes)):
            if isinstance(image_file, str) and os.path.exists(image_file):
                pil_img = PILImage.open(image_file)
            else:
                raw_bytes = image_file if isinstance(image_file, bytes) else base64.b64decode(image_file)
                pil_img = PILImage.open(BytesIO(raw_bytes))
        else:
            image_file.seek(0)
            pil_img = PILImage.open(image_file)
        
        if pil_img.mode != 'RGB':
            pil_img = pil_img.convert('RGB')
    except Exception:
        pil_img = PILImage.new('RGB', (224, 224), color='#CBD5E1')

    # Dimensions preserving aspect ratio
    img_aspect = pil_img.width / float(pil_img.height)
    max_h = 240
    disp_w = min(240, max_h * img_aspect)
    disp_h = disp_w / img_aspect

    temp_input_path = f"temp_input_{uuid.uuid4().hex[:8]}.png"
    pil_img.save(temp_input_path, format="PNG")
    temp_files_to_cleanup.append(temp_input_path)

    rl_input_img = RLImage(temp_input_path, width=disp_w, height=disp_h)
    rl_input_img.hAlign = 'CENTER'

    img_card = Table([[rl_input_img]], colWidths=[printable_width])
    img_card.setStyle(TableStyle([
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#0F172A')), # Dark medical mount
        ('BOX', (0, 0), (-1, -1), 1, BORDER_DARK),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
    ]))
    Story.append(img_card)
    Story.append(Spacer(1, 10))

    # C. Primary Prediction Result Card
    Story.append(SectionHeading("PRIMARY INFERENCE CLASSIFICATION", "Real-time ResNet50 softmax distribution outcome", width=printable_width))
    Story.append(Spacer(1, 6))

    pred_accent = get_class_color(predicted_class)
    conf_val = float(confidence)
    if conf_val >= 90.0:
        conf_status = "High Certainty"
    elif conf_val >= 70.0:
        conf_status = "Moderate Certainty"
    else:
        conf_status = "Borderline / Clinical Review Advised"

    pred_card_data = [
        [
            Paragraph("<font size=7.5 color='#64748B'><b>PREDICTED CATEGORY</b></font>", normal_style),
            Paragraph("<font size=7.5 color='#64748B'><b>CONFIDENCE LEVEL</b></font>", normal_style),
            Paragraph("<font size=7.5 color='#64748B'><b>STATUS INDICATOR</b></font>", normal_style)
        ],
        [
            Paragraph(f"<font size=14 color='{pred_accent.hexval()}'><b>{predicted_class}</b></font>", normal_style),
            Paragraph(f"<font size=14 color='#0F172A'><b>{conf_val:.2f}%</b></font>", normal_style),
            Paragraph(f"<font size=9.5 color='#2563EB'><b>{conf_status}</b></font>", normal_style)
        ]
    ]

    pred_table = Table(pred_card_data, colWidths=[170, 160, 182])
    pred_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, BORDER_COLOR),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, 0), 5),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 2),
        ('TOPPADDING', (0, 1), (-1, 1), 2),
        ('BOTTOMPADDING', (0, 1), (-1, 1), 6),
    ]))
    Story.append(pred_table)
    Story.append(Spacer(1, 8))

    # Horizontal confidence meter bar
    d_conf = Drawing(printable_width, 16)
    d_conf.add(Rect(0, 3, printable_width, 10, fillColor=colors.HexColor('#E2E8F0'), strokeColor=None, rx=3.5, ry=3.5))
    fill_len = max(6, (conf_val / 100.0) * printable_width)
    d_conf.add(Rect(0, 3, fill_len, 10, fillColor=pred_accent, strokeColor=None, rx=3.5, ry=3.5))
    Story.append(d_conf)

    # PAGE BREAK -> Moves Model Analysis & Explainability cleanly to Page 2
    Story.append(PageBreak())

    # ==================================================================
    # PAGE 2: MODEL ANALYSIS & EXPLAINABILITY
    # ==================================================================

    # A. Class Probability Analysis Section
    Story.append(SectionHeading("CLASS PROBABILITY ANALYSIS", "Mathematical softmax distribution across target diagnostic classes", width=printable_width))
    Story.append(Spacer(1, 6))

    prob_dict = {}
    for i, cls_name in enumerate(CLASSES):
        if i < len(probabilities):
            prob_dict[cls_name] = float(probabilities[i])
        else:
            prob_dict[cls_name] = 0.0

    prob_box = []
    for cls_name in CLASSES:
        is_top = (cls_name == predicted_class)
        prob_box.append(ProbabilityRow(cls_name, prob_dict[cls_name], is_top, width=printable_width))
        prob_box.append(Spacer(1, 3))
    Story.append(KeepTogether(prob_box))
    Story.append(Spacer(1, 8))

    # B. AI Explainability - Grad-CAM Section
    gradcam_pil = None
    if gradcam_overlay:
        try:
            if isinstance(gradcam_overlay, PILImage.Image):
                gradcam_pil = gradcam_overlay
            elif isinstance(gradcam_overlay, str):
                if gradcam_overlay.startswith("data:image"):
                    base64_data = gradcam_overlay.split(",")[1]
                    gradcam_pil = PILImage.open(BytesIO(base64.b64decode(base64_data)))
                elif os.path.exists(gradcam_overlay):
                    gradcam_pil = PILImage.open(gradcam_overlay)
            elif isinstance(gradcam_overlay, bytes):
                gradcam_pil = PILImage.open(BytesIO(gradcam_overlay))

            if gradcam_pil and gradcam_pil.mode != 'RGB':
                gradcam_pil = gradcam_pil.convert('RGB')
        except Exception:
            gradcam_pil = None

    if gradcam_pil is not None:
        Story.append(SectionHeading("AI EXPLAINABILITY · GRAD-CAM HEATMAP", "Visual activation mapping of influential pulmonary features (Layer: conv5_block3_out)", width=printable_width))
        Story.append(Spacer(1, 6))

        g_w = 145
        g_h = 145

        temp_grad_path = f"temp_gradcam_{uuid.uuid4().hex[:8]}.png"
        gradcam_pil.save(temp_grad_path, format="PNG")
        temp_files_to_cleanup.append(temp_grad_path)

        grad_img_flow = RLImage(temp_grad_path, width=g_w, height=g_h)
        orig_img_flow = RLImage(temp_input_path, width=g_w, height=g_h)

        caption_orig = Paragraph("<b>Original Radiograph</b><br/><font size=6.5 color='#64748B'>Frontal View (224×224)</font>", normal_style)
        caption_grad = Paragraph("<b>Grad-CAM Saliency Overlay</b><br/><font size=6.5 color='#64748B'>Pulmonary Focus Regions</font>", normal_style)

        side_by_side_table = Table(
            [
                [orig_img_flow, grad_img_flow],
                [caption_orig, caption_grad]
            ],
            colWidths=[printable_width / 2.0, printable_width / 2.0]
        )
        side_by_side_table.setStyle(TableStyle([
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 3),
            ('TOPPADDING', (0, 1), (-1, 1), 2),
        ]))
        Story.append(side_by_side_table)
        Story.append(Spacer(1, 4))

        grad_note = (
            "<b>Grad-CAM Interpretability Notice:</b> Gradient-weighted Class Activation Mapping computes gradients of "
            "the predicted class with respect to the final convolutional feature maps, visually indicating anatomical focus "
            "regions. It provides model transparency and interpretability, but does not establish medical correctness."
        )
        Story.append(Paragraph(grad_note, ParagraphStyle(name='GradNote', parent=normal_style, fontSize=7, leading=10, textColor=TEXT_MUTED)))
        Story.append(Spacer(1, 8))

    # C. Dynamic AI Model Analysis Summary
    Story.append(SectionHeading("MODEL ANALYSIS SUMMARY", "Automated technical synthesis of neural network activations", width=printable_width))
    Story.append(Spacer(1, 5))

    other_classes = [c for c in CLASSES if c != predicted_class]
    other_details = ", ".join([f"{c}: {prob_dict[c]*100:.2f}%" for c in other_classes])

    summary_text = (
        f"This report was automatically synthesized by MediVision AI leveraging a fine-tuned <b>ResNet50</b> "
        f"residual deep neural network. Saliency evaluation and softmax probability distribution assigned the primary classification "
        f"to <b>{predicted_class}</b> with an internal model confidence of <b>{conf_val:.2f}%</b> (evaluated against "
        f"{other_details}). All inference calculations reflect statistical patterns learned across labeled research datasets "
        f"and must be contextualized within complete clinical examinations."
    )
    Story.append(Paragraph(summary_text, normal_style))
    Story.append(Spacer(1, 8))

    # D. System Identification & Authenticity Card
    auth_data = [
        [
            Paragraph("<b>Automated System Identification:</b>", bold_label),
            Paragraph("MediVision AI Automated Analysis Engine (v2.1.0)", val_style),
            Paragraph("<b>Diagnostic Model:</b>", bold_label),
            Paragraph("ResNet50 / TensorFlow Keras", val_style)
        ],
        [
            Paragraph("<b>Verification Analysis ID:</b>", bold_label),
            Paragraph(safe_analysis_id, val_style),
            Paragraph("<b>Generation Timestamp:</b>", bold_label),
            Paragraph(timestamp_display, val_style)
        ]
    ]
    auth_table = Table(auth_data, colWidths=[130, 126, 120, 136])
    auth_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#F8FAFC')),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ('TOPPADDING', (0, 0), (-1, -1), 3),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    Story.append(auth_table)
    Story.append(Spacer(1, 8))

    # E. Prominent Medical Disclaimer Box
    disclaimer_text = (
        "<b>MEDICAL DISCLAIMER:</b> MediVision AI is an educational AI-assisted screening prototype developed for "
        "academic and research purposes. Its predictions are based on patterns learned from the training dataset and are not "
        "equivalent to a definitive medical diagnosis. This system is not a substitute for professional medical evaluation, "
        "diagnosis, or treatment. Always consult a qualified healthcare professional for medical advice."
    )
    disc_card = Table([[Paragraph(disclaimer_text, ParagraphStyle(name='DiscStyle', parent=normal_style, fontSize=7, leading=9.5, textColor=colors.HexColor('#475569')))]], colWidths=[printable_width])
    disc_card.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#FEF3C7')), # Warm alert tint
        ('BOX', (0, 0), (-1, -1), 1, colors.HexColor('#F59E0B')),     # Amber border
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    Story.append(disc_card)

    # Build Document with NumberedCanvas
    doc.build(Story, canvasmaker=NumberedCanvas)

    # Cleanup temporary local image files safely
    for tmp_file in temp_files_to_cleanup:
        try:
            if os.path.exists(tmp_file):
                os.remove(tmp_file)
        except Exception:
            pass

    pdf_bytes = buffer.getvalue()
    buffer.close()
    return pdf_bytes
