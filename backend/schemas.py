from pydantic import BaseModel
from typing import Optional


class LoginRequest(BaseModel):
    userId: str
    password: str
    role: str  # e.g., "patient", "doctor", "admin"


class LoginResponse(BaseModel):
    success: bool
    message: str
    role: str
    userId: str
    token: str


class ChatRequest(BaseModel):
    message: str
    language: str = "en-IN"  # Matches VoiceAssistant.jsx ("en-IN", "kn-IN", "hi-IN")
    userId: Optional[str] = "guest"


class ChatResponse(BaseModel):
    reply: str
    intent: str  # "find_doctor" | "book_appointment" | "hospital_info" | "general"
    data: Optional[dict] = None


class AppointmentRequest(BaseModel):
    patientId: str
    doctorId: str
    date: str
    timeSlot: str
    notes: Optional[str] = ""