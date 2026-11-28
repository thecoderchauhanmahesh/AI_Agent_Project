import io
from xml.sax.saxutils import escape
from docx import Document
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet


def generate_docx(resume_text: str) -> bytes:
    """Generates an ATS-friendly DOCX from text."""
    doc = Document()
    doc.add_heading("Optimized Resume", 0)

    # Very basic text dump for now; in a real app, parse sections properly
    for line in resume_text.split('\n'):
        if line.strip():
            doc.add_paragraph(line.strip())

    file_stream = io.BytesIO()
    doc.save(file_stream)
    return file_stream.getvalue()


def generate_pdf(resume_text: str) -> bytes:
    """Generates an ATS-friendly PDF from text using ReportLab."""
    file_stream = io.BytesIO()
    doc = SimpleDocTemplate(file_stream, pagesize=letter)
    styles = getSampleStyleSheet()
    Story = []

    Story.append(Paragraph("Optimized Resume", styles['Title']))
    Story.append(Spacer(1, 12))

    for line in resume_text.split('\n'):
        if line.strip():
            safe_text = escape(line.strip())
            Story.append(Paragraph(safe_text, styles['Normal']))
            Story.append(Spacer(1, 6))

    doc.build(Story)
    return file_stream.getvalue()
