import os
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

NVIDIA_NIM_API_KEY = os.getenv("NVIDIA_NIM_API_KEY")

client = OpenAI(
  base_url = "https://integrate.api.nvidia.com/v1",
  api_key = NVIDIA_NIM_API_KEY
)

class EmotionRequest(BaseModel):
    text: str

class EmotionResponse(BaseModel):
    emotion: str

@app.post("/analyze", response_model=EmotionResponse)
async def analyze_emotion(request: EmotionRequest):
    if not NVIDIA_NIM_API_KEY:
        # Fallback simplistic rule-based logic
        text = request.text.lower()
        if any(word in text for word in ["happy", "good", "great", "awesome", "love"]):
            return {"emotion": "happy"}
        elif any(word in text for word in ["angry", "mad", "bad", "hate", "terrible"]):
            return {"emotion": "angry"}
        elif any(word in text for word in ["sad", "cry", "depressed", "down"]):
            return {"emotion": "sad"}
        elif any(word in text for word in ["wow", "omg", "surprised", "shocked"]):
            return {"emotion": "surprised"}
        elif any(word in text for word in ["scared", "fear", "terrified", "spooky"]):
            return {"emotion": "scared"}
        elif any(word in text for word in ["confused", "huh", "what", "puzzled"]):
            return {"emotion": "confused"}
        else:
            return {"emotion": "neutral"}
    
    try:
        completion = client.chat.completions.create(
            model="meta/llama-3.1-8b-instruct",
            messages=[
                {
                    "role": "user",
                    "content": f"You are an emotion classifier. Given a text, reply ONLY with one of the following seven words: 'happy', 'angry', 'sad', 'neutral', 'surprised', 'scared', or 'confused'. Do not provide any other text, explanation, or punctuation.\n\nText: {request.text}"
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
        return {"emotion": "neutral"}

# Serve static files from the frontend/dist directory
# This should be at the end to not catch API routes
frontend_dist_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "frontend", "dist")

if os.path.exists(frontend_dist_path):
    app.mount("/", StaticFiles(directory=frontend_dist_path, html=True), name="static")

@app.get("/{full_path:path}")
async def serve_react_app(full_path: str):
    index_path = os.path.join(frontend_dist_path, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"error": "Frontend not built or path not found"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8080))
    uvicorn.run(app, host="0.0.0.0", port=port)
