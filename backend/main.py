import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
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
        
        # Ensure fallback safety if the model outputs something weird
        valid_emotions = ["happy", "angry", "sad", "neutral", "surprised", "scared", "confused"]
        if emotion not in valid_emotions:
            # Basic fallback
            for state in valid_emotions:
                if state in emotion:
                    return {"emotion": state}
            return {"emotion": "neutral"}

        return {"emotion": emotion}

    except Exception as e:
        print(f"Error during API call: {e}")
        return {"emotion": "neutral"}

@app.get("/health")
def health_check():
    return {"status": "ok"}
