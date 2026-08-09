import os
import re
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

app = FastAPI(title="EmotiRobo Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

AI_API_KEY = (
    os.getenv("AI_API_KEY")
    or os.getenv("NVIDIA_NIM_API_KEY")
    or os.getenv("OPENAI_API_KEY")
)
AI_BASE_URL = os.getenv("AI_BASE_URL", "https://integrate.api.nvidia.com/v1")
AI_MODEL = os.getenv("AI_MODEL", "meta/llama-3.1-8b-instruct")

client = OpenAI(base_url=AI_BASE_URL, api_key=AI_API_KEY) if AI_API_KEY else None

class EmotionRequest(BaseModel):
    text: str

class EmotionResponse(BaseModel):
    emotion: str

def fallback_emotion(text: str) -> str:
    text = re.sub(r"[^a-z0-9#]+", " ", text.lower()).strip()

    # Achievement language often implies happiness without using the word
    # "happy" explicitly. Keep these rules local so the app still works when
    # the external model is unavailable or its credentials are rejected.
    achievement_patterns = [
        r"\b(?:got|won|earned|achieved|received|secured|landed|placed|ranked|came in)\b.{0,30}\b(?:#\s*1|1st|first(?:\s+place)?|number one)\b",
        r"\b(?:first place|top spot|best score|highest score|passed my exam|got promoted|new job|promotion)\b",
    ]
    positive_words = [
        "happy", "glad", "good", "great", "awesome", "amazing", "excellent",
        "wonderful", "love", "proud", "excited", "grateful", "thankful",
        "relieved", "success", "successful", "victory", "celebrate", "celebration",
        "accomplished", "joy", "fun",
    ]
    if any(re.search(pattern, text) for pattern in achievement_patterns) or any(
        re.search(rf"\b{re.escape(word)}\b", text) for word in positive_words
    ):
        return "happy"
    if any(word in text for word in ["angry", "mad", "furious", "hate", "terrible", "enraged"]):
        return "angry"
    if any(word in text for word in ["sad", "cry", "depressed", "down", "failed", "lost", "rejected", "disappointed"]):
        return "sad"
    if any(word in text for word in ["wow", "omg", "surprised", "shocked"]):
        return "surprised"
    if any(word in text for word in ["scared", "fear", "terrified", "spooky"]):
        return "scared"
    if any(word in text for word in ["confused", "huh", "what", "puzzled"]):
        return "confused"
    return "neutral"

@app.post("/analyze", response_model=EmotionResponse)
async def analyze_emotion(request: EmotionRequest):
    if client is None:
        return {"emotion": fallback_emotion(request.text)}
    
    try:
        completion = client.chat.completions.create(
            model=AI_MODEL,
            messages=[
                {
                    "role": "user",
                    "content": f"You are a context-aware emotion classifier. Infer the speaker's emotional state from the meaning, event, outcome, intent, and tone of the entire statement. Do not rely only on explicit emotion words. For example, 'I got 1st place' means happy, 'I failed my exam' means sad, and 'I cannot believe that happened' usually means surprised. Reply ONLY with one of these seven labels: happy, angry, sad, neutral, surprised, scared, or confused. Do not provide an explanation or punctuation.\n\nText: {request.text}"
                }
            ],
            temperature=0.2,
            top_p=0.7,
            max_tokens=5,
        )
        
        emotion = completion.choices[0].message.content.strip().lower()
        
        valid_emotions = ["happy", "angry", "sad", "neutral", "surprised", "scared", "confused"]
        if emotion not in valid_emotions:
            for state in valid_emotions:
                if state in emotion:
                    return {"emotion": state}
            return {"emotion": "neutral"}

        return {"emotion": emotion}

    except Exception as e:
        print(f"Error during API call: {e}")
        return {"emotion": fallback_emotion(request.text)}

# API routes should come first
@app.get("/health")
def health_check():
    return {"status": "ok"}

# Then serve specific static assets if needed, or just let the catch-all handle it
# But we must serve the assets folder directly for performance
frontend_dist_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "frontend", "dist")
assets_path = os.path.join(frontend_dist_path, "assets")

if os.path.exists(assets_path):
    app.mount("/assets", StaticFiles(directory=assets_path), name="assets")

# Specific route for the robot model and other public files
public_path = frontend_dist_path
@app.get("/RobotExpressive.glb")
async def serve_model():
    return FileResponse(os.path.join(public_path, "RobotExpressive.glb"))

# The catch-all route for the React SPA
@app.get("/{full_path:path}")
async def serve_react_app(full_path: str):
    # If the path looks like a file (has an extension), try to serve it from dist
    file_path = os.path.join(frontend_dist_path, full_path)
    if os.path.isfile(file_path):
        return FileResponse(file_path)
    
    # Otherwise, serve index.html for React Router to handle the route
    index_path = os.path.join(frontend_dist_path, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"error": "Frontend not built or index.html missing"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8080))
    uvicorn.run(app, host="0.0.0.0", port=port)
