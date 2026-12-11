
from fastapi import FastAPI
import sqlite3
from pathlib import Path

app = FastAPI(title="Multispeciality Hospital API")

DB_NAME = Path(__file__).resolve().parent / "hospital.db"


# Database connection
def get_connection():
    conn = sqlite3.connect(DB_NAME.as_uri() + "?mode=ro", uri=True)
    conn.row_factory = sqlite3.Row
    return conn


# Home API
@app.get("/")
def home():
    return {
        "message": "Welcome to Multispeciality Hospital",
        "status": "API is working successfully"
    }


# View all departments
@app.get("/departments")
def get_departments():
    conn = get_connection()

    try:
        departments = conn.execute(
            "SELECT * FROM departments"
        ).fetchall()

        return [dict(row) for row in departments]
    finally:
        conn.close()


# View all doctors
@app.get("/doctors")
def get_doctors():
    conn = get_connection()

    try:
        doctors = conn.execute(
            "SELECT * FROM doctors"
        ).fetchall()

        return [dict(row) for row in doctors]
    finally:
        conn.close()



# View available slots for a doctor
@app.get("/availability/{doctor_id}")
def get_availability(doctor_id: int):
    conn = get_connection()

    try:
        slots = conn.execute("""
            SELECT da.*
            FROM doctor_availability da
            WHERE da.doctor_id = ?
            AND NOT EXISTS (
                SELECT 1
                FROM appointments a
                WHERE a.slot_id = da.slot_id
                AND a.status = 'Confirmed'
            )
            AND datetime(
                da.slot_date || ' ' || da.slot_time
            ) >= datetime('now', 'localtime')
            ORDER BY da.slot_date, da.slot_time
        """, (doctor_id,)).fetchall()

        return [dict(row) for row in slots]

    finally:
        conn.close()
