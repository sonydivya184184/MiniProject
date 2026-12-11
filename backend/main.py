from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional

from schemas import LoginRequest, LoginResponse, ChatRequest, ChatResponse, AppointmentRequest
import services

app = FastAPI(title="Voice Peer REST API", version="1.0.0")

# Allow React frontend (Vite default port 5173 & CRA port 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health_check():
    return {"status": "online", "service": "Voice Peer API"}


# 1. Login Endpoint (Connects to Login.jsx & App.jsx handleLogin)
@app.post("/api/auth/login", response_model=LoginResponse)
def login(request: LoginRequest):
    result = services.authenticate_user(request.userId, request.password, request.role)
    if not result["success"]:
        raise HTTPException(status_code=401, detail=result["message"])
    return result


# 2. Voice/Text Assistant Chat Endpoint (Connects to VoiceAssistant.jsx)
@app.post("/api/assistant/chat", response_model=ChatResponse)
def assistant_chat(request: ChatRequest):
    if not request.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty.")
    return services.generate_assistant_reply(request.message, request.language)


# 3. Get Doctors List
@app.get("/api/doctors")
def list_doctors(department: Optional[str] = None):
    return {"doctors": services.get_doctors(department)}


# 4. Book Appointment
@app.post("/api/appointments")
def book_appointment(request: AppointmentRequest):
    appointment = services.create_appointment(request.model_dump())
    return {"success": True, "appointment": appointment}