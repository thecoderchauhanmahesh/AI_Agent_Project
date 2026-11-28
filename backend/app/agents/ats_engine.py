from sentence_transformers import SentenceTransformer, util
import re

# Load a pre-trained sentence transformer model
# We use a lightweight model suitable for semantic similarity
try:
    model = SentenceTransformer('all-MiniLM-L6-v2')
except Exception as e:
    print(f"Warning: Could not load sentence-transformers model. {e}")
    model = None

def extract_keywords_simple(text: str) -> list[str]:
    """
    A very basic fallback keyword extractor.
    In a real scenario, this should be done using an LLM (like Gemini/OpenAI) to extract actual skills.
    """
    # Remove punctuation and lowercase
    clean_text = re.sub(r'[^\w\s]', '', text.lower())
    words = clean_text.split()
    # Filter out common stop words and keep words > 2 chars
    stopwords = {"and", "the", "for", "with", "from", "that", "this", "are", "can"}
    keywords = list(set([w for w in words if w not in stopwords and len(w) > 2]))
    return keywords

def calculate_ats_score(resume_text: str, jd_text: str) -> dict:
    """
    Calculates semantic similarity between Resume and JD.
    Returns match percentage and missing keywords.
    """
    if not model:
        return {"error": "Model not loaded", "match_percentage": 0}

    # Calculate semantic similarity
    resume_embedding = model.encode(resume_text, convert_to_tensor=True)
    jd_embedding = model.encode(jd_text, convert_to_tensor=True)
    
    cosine_scores = util.cos_sim(resume_embedding, jd_embedding)
    match_score = cosine_scores.item() * 100
    
    # Simple Keyword comparison (mocking actual LLM keyword extraction for now)
    resume_keywords = set(extract_keywords_simple(resume_text))
    jd_keywords = set(extract_keywords_simple(jd_text))
    
    missing_keywords = list(jd_keywords - resume_keywords)[:10] # Top 10 missing
    matching_keywords = list(jd_keywords.intersection(resume_keywords))[:10]

    return {
        "match_percentage": round(match_score, 2),
        "missing_keywords": missing_keywords,
        "matching_keywords": matching_keywords
    }
