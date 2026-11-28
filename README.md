# AI-Powered Resume Optimization Agent

A full-stack, production-ready web application designed to help users optimize their resumes for Applicant Tracking Systems (ATS) by comparing their resume against a specific Job Description. It features an AI-powered rewriter that transforms bullet points into the STAR format and exports beautiful, ATS-compliant PDF and DOCX files.

## Features

- **Resume Parsing:** Upload PDF or DOCX files to extract experience, skills, and education.
- **Job Description Analysis:** Extracts key skills and requirements from JDs.
- **ATS Match Engine:** Calculates semantic similarity using `sentence-transformers` to provide an ATS Match Score and missing keywords.
- **AI Rewriter:** Utilizes Gemini 1.5 Pro to rewrite resume bullet points in a highly professional, quantified, and action-oriented format.
- **ATS-Friendly Generator:** Exports clean, standard, single-column PDF and DOCX files guaranteed to be readable by modern ATS systems.
- **Premium UI:** Cinematic, responsive dashboard using Next.js 15, Tailwind v4, shadcn/ui, and Framer Motion.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend:** FastAPI (Python 3.12), SQLAlchemy, PyMuPDF, python-docx, ReportLab
- **AI/ML:** LangChain, Google Gemini API, `sentence-transformers`
- **Authentication:** Clerk

## Getting Started

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- Clerk Account (for Authentication)
- Google Gemini API Key

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up environment variables:
   Create a `.env` file in the `backend` directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
5. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Ensure your `.env.local` contains Clerk keys:
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   ```
4. Run the Next.js development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment
- **Frontend:** Ready for zero-config deployment on [Vercel](https://vercel.com).
- **Backend:** Ready for deployment on [Render](https://render.com) or Railway. Make sure to define the start command as `uvicorn main:app --host 0.0.0.0 --port $PORT`.

## Architecture Overview
The frontend communicates directly with the Python FastAPI backend via REST. 
1. **`/api/upload`**: Receives PDF/DOCX, extracts text, calculates Cosine Similarity against JD using `sentence-transformers`.
2. **`/api/rewrite`**: Invokes the LangChain + Gemini LLM agent to format a given bullet point.
3. **`/api/export`**: Compiles the final text into ATS-compliant PDF/DOCX layouts.
