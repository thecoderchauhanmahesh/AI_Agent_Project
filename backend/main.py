from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from app.parsers.resume_parser import parse_resume
from app.agents.ats_engine import calculate_ats_score
from app.agents.rewriter import rewrite_bullet
from app.agents.formatter import generate_pdf, generate_docx
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Resume Optimization Agent API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RewriteRequest(BaseModel):
    bullet_point: str
    keywords: List[str]

class ExportRequest(BaseModel):
    resume_text: str
    format: str = "pdf"

@app.get("/")
def read_root():
    return {"message": "Welcome to the Resume Optimization API"}

@app.post("/api/upload")
async def upload_resume(file: UploadFile = File(...), jd_text: str = Form("")):
    if not file.filename.endswith(('.pdf', '.docx')):
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported.")
    
    content = await file.read()
    
    try:
        text = parse_resume(content, file.filename)
        
        # Calculate ATS Score if JD is provided
        ats_result = None
        if jd_text:
            ats_result = calculate_ats_score(text, jd_text)
            
        return {
            "filename": file.filename,
            "extracted_text": text,
            "ats_result": ats_result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/rewrite")
def api_rewrite_bullet(req: RewriteRequest):
    rewritten = rewrite_bullet(req.bullet_point, req.keywords)
    return {"original": req.bullet_point, "rewritten": rewritten}

@app.post("/api/export")
def api_export_resume(req: ExportRequest):
    if req.format.lower() == 'pdf':
        pdf_bytes = generate_pdf(req.resume_text)
        return Response(content=pdf_bytes, media_type="application/pdf", headers={"Content-Disposition": "attachment; filename=optimized_resume.pdf"})
    elif req.format.lower() == 'docx':
        docx_bytes = generate_docx(req.resume_text)
        return Response(content=docx_bytes, media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document", headers={"Content-Disposition": "attachment; filename=optimized_resume.docx"})
    else:
        raise HTTPException(status_code=400, detail="Invalid format. Use pdf or docx.")
