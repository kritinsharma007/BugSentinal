from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()
client = OpenAI(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    base_url="https://openrouter.ai/api/v1"
)
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class BugRequest(BaseModel):
    error: str

@app.post("/analyze")
async def analyze_bug(request: BugRequest):

    prompt = f"""
    You are an expert Python debugging assistant.

    Analyze this Python error:

    {request.error}

    Give:
    1. Error Explanation
    2. Possible Cause
    3. Suggested Fix
    4. Severity
    5. Prevention Tips
    """

    response = client.chat.completions.create(
    model="deepseek/deepseek-chat",
    messages=[
        {
            "role": "user",
            "content": prompt
        }
    ],
    max_tokens=500,
    timeout=30
)

    return {
    "analysis": response.choices[0].message.content
    }