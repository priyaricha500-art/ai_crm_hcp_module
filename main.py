from fastapi import FastAPI
from pydantic import BaseModel

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


data_store = []

class Prompt(BaseModel):
    message: str

@app.post("/ai")
def ai_chat(prompt: Prompt):
    text = prompt.message.lower()

    # simple AI logic
    name = "Unknown"
    if "dr" in text:
        name = "Doctor"

    if "meeting" in text:
        interaction_type = "Meeting"
    else:
        interaction_type = "Call"

    if "positive" in text:
        sentiment = "Positive"
    else:
        sentiment = "Neutral"

    return {
        "name": name,
        "type": interaction_type,
        "notes": prompt.message,
        "sentiment": sentiment
    }

class Interaction(BaseModel):
    name: str
    date: str
    type: str
    notes: str

@app.get("/")
def home():
    return {"message": "API running successfully"}

@app.post("/log")
def log_interaction(interaction: Interaction):
    data_store.append(interaction.dict())
    return {"message": "Saved successfully"}

@app.post("/ai")
def ai_chat(prompt: dict):
    text = prompt["message"]

    return {
        "name": "Dr. AI",
        "type": "Meeting",
        "notes": text
    }

@app.get("/all")
def get_all():
    return data_store
