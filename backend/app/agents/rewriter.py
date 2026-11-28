from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
import os

# Check for API Key
api_key = os.getenv("GEMINI_API_KEY")

if api_key:
    # Initialize the LLM (Gemini 3.1 Pro or Flash)
    llm = ChatGoogleGenerativeAI(
        model="gemini-1.5-pro",
        google_api_key=api_key
    )
else:
    llm = None
    print("Warning: GEMINI_API_KEY not found. "
          "Rewriter agent will not function.")

# Prompt template for rewriting bullet points
rewrite_template = """
You are an expert Resume Writer and ATS Optimizer.
Your task is to rewrite the provided resume bullet point to be more impactful,
using the STAR method (Situation, Task, Action, Result).
Quantify achievements where possible, but do NOT invent false metrics.
Use strong action verbs.
Ensure it aligns with the following Job Description Keywords: {keywords}

Original Bullet Point:
{bullet_point}

Rewritten Bullet Point:
"""

if llm:
    prompt = PromptTemplate(
        input_variables=["keywords", "bullet_point"],
        template=rewrite_template
    )
    rewrite_chain = prompt | llm
else:
    rewrite_chain = None


def rewrite_bullet(bullet_point: str, keywords: list[str] = None) -> str:
    """
    Rewrites a single bullet point using the LLM.
    """
    if keywords is None:
        keywords = []

    if not rewrite_chain:
        return f"[Requires GEMINI_API_KEY] Original: {bullet_point}"

    keywords_str = ", ".join(keywords) if keywords else "None specific"

    try:
        response = rewrite_chain.invoke({
            "keywords": keywords_str,
            "bullet_point": bullet_point
        })
        return response.content.strip()
    except Exception as e:
        print(f"Error rewriting bullet point: {e}")
        return bullet_point
