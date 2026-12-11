import os
from google import genai
from google.genai import types

# Initialize Gemini client if GEMINI_API_KEY is set in environment
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=GEMINI_API_KEY) if GEMINI_API_KEY else None

# --- MOCK DATA (Replace with teammate's DB queries) ---
MOCK_DOCTORS = [
    {"id": "D101", "name": "Dr. Ananya Rao", "department": "Cardiology", "available": "Mon-Fri, 10 AM - 2 PM"},
    {"id": "D102", "name": "Dr. Karthik Shetty", "department": "Orthopedics", "available": "Tue-Sat, 11 AM - 4 PM"},
    {"id": "D103", "name": "Dr. Meera Nair", "department": "Pediatrics", "available": "Mon-Sat, 9 AM - 1 PM"},
]

MOCK_APPOINTMENTS = []


def authenticate_user(user_id: str, password: str, role: str) -> dict:
    # TODO: Replace with teammate's DB user lookup & password verification
    if not user_id or not password:
        return {"success": False, "message": "User ID and password are required."}
    return {
        "success": True,
        "message": f"Welcome {role}! Login successful.",
        "role": role,
        "userId": user_id,
        "token": f"demo-jwt-token-{user_id}-{role}"
    }


def get_doctors(department: str = None) -> list:
    # TODO: Replace with teammate's DB SELECT query
    if department:
        return [d for d in MOCK_DOCTORS if department.lower() in d["department"].lower()]
    return MOCK_DOCTORS


def create_appointment(payload: dict) -> dict:
    # TODO: Replace with teammate's DB INSERT query
    appointment = {
        "appointmentId": f"APT-{1000 + len(MOCK_APPOINTMENTS) + 1}",
        **payload,
        "status": "Confirmed"
    }
    MOCK_APPOINTMENTS.append(appointment)
    return appointment


def generate_assistant_reply(message: str, language: str) -> dict:
    msg_lower = message.lower()

    # Basic intent detection
    if "doctor" in msg_lower or "specialist" in msg_lower or "cardio" in msg_lower:
        intent = "find_doctor"
        extra_data = {"doctors": get_doctors()}
    elif "appointment" in msg_lower or "book" in msg_lower or "schedule" in msg_lower:
        intent = "book_appointment"
        extra_data = {"available_slots": ["10:00 AM", "11:30 AM", "03:00 PM"]}
    elif "timing" in msg_lower or "location" in msg_lower or "hospital" in msg_lower:
        intent = "hospital_info"
        extra_data = {"hours": "24/7 Emergency | OPD: 8 AM - 8 PM", "emergency": "108"}
    else:
        intent = "general"
        extra_data = None

    # Use Gemini AI if API key is provided; otherwise use fallback replies
    if client:
        lang_instruction = "Respond in Kannada." if language.startswith("kn") else "Respond in clear, polite English."
        system_prompt = (
            "You are Voice Peer, an intelligent AI hospital receptionist. "
            "Keep answers concise (2-3 sentences) so they sound natural when spoken aloud via Text-to-Speech. "
            f"{lang_instruction} Available doctors: {MOCK_DOCTORS}"
        )
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=message,
            config=types.GenerateContentConfig(system_instruction=system_prompt)
        )
        reply_text = response.text
    else:
        if intent == "find_doctor":
            reply_text = "We have Dr. Ananya Rao in Cardiology, Dr. Karthik Shetty in Orthopedics, and Dr. Meera Nair in Pediatrics. Who would you like to consult?"
        elif intent == "book_appointment":
            reply_text = "I can help you book an appointment. Available slots today are 10:00 AM, 11:30 AM, and 3:00 PM. Which doctor and time do you prefer?"
        elif intent == "hospital_info":
            reply_text = "Our OPD is open from 8 AM to 8 PM, and Emergency services operate 24/7."
        else:
            reply_text = "I'm Voice Peer, your hospital assistant. You can ask me to find a doctor, check hospital timings, or book an appointment."

    return {"reply": reply_text, "intent": intent, "data": extra_data}