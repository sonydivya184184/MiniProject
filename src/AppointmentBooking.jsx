import React, { useState } from "react";
import {
  CalendarDays,
  Clock,
  Stethoscope,
  UserRound,
  CheckCircle,
  ArrowLeft
} from "lucide-react";
import "./AppointmentBooking.css";

function AppointmentBooking({ onBack, onSubmit }) {
  const [formData, setFormData] = useState({
    patientName: "",
    department: "",
    doctor: "",
    date: "",
    time: "",
    reason: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const doctors = {
    Cardiology: ["Dr. Ananya Sharma", "Dr. Vikram Rao"],
    "General Medicine": ["Dr. Rahul Kumar", "Dr. Meera Nair"],
    Neurology: ["Dr. Arjun Reddy", "Dr. Priya Menon"],
    Orthopedics: ["Dr. Kiran Kumar", "Dr. Sneha Rao"],
    Dermatology: ["Dr. Neha Sharma", "Dr. Rohan Das"]
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "department" ? { doctor: "" } : {})
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const appointment = {
      ...formData,
      id: Date.now(),
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    if (onSubmit) {
      onSubmit(appointment);
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="booking-page">
        <div className="booking-success">
          <CheckCircle size={65} />

          <h2>Appointment Request Submitted!</h2>

          <p>
            Your appointment request has been recorded.
            The receptionist will review your request.
          </p>

          <div className="booking-summary">
            <p><strong>Patient:</strong> {formData.patientName}</p>
            <p><strong>Doctor:</strong> {formData.doctor}</p>
            <p><strong>Department:</strong> {formData.department}</p>
            <p><strong>Date:</strong> {formData.date}</p>
            <p><strong>Time:</strong> {formData.time}</p>
            <p><strong>Status:</strong> Pending confirmation</p>
          </div>

          <button
            className="booking-submit"
            onClick={onBack}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">

      <div className="booking-container">

        <button className="booking-back" onClick={onBack}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <div className="booking-heading">
          <div className="booking-icon">
            <CalendarDays size={30} />
          </div>

          <h1>Book an Appointment</h1>

          <p>
            Schedule your hospital visit with your preferred doctor.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">

          <div className="booking-section-title">
            <UserRound size={20} />
            Patient Information
          </div>

          <label>Patient Full Name</label>
          <input
            type="text"
            name="patientName"
            placeholder="Enter your full name"
            value={formData.patientName}
            onChange={handleChange}
            required
          />

          <div className="booking-section-title">
            <Stethoscope size={20} />
            Doctor Information
          </div>

          <label>Select Department</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Choose a department</option>
            {Object.keys(doctors).map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <label>Select Doctor</label>
          <select
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            required
            disabled={!formData.department}
          >
            <option value="">Choose a doctor</option>
            {(doctors[formData.department] || []).map((doctor) => (
              <option key={doctor} value={doctor}>
                {doctor}
              </option>
            ))}
          </select>

          <div className="booking-section-title">
            <Clock size={20} />
            Appointment Schedule
          </div>

          <div className="booking-two-columns">

            <div>
              <label>Select Date</label>
              <input
                type="date"
                name="date"
                min={new Date().toISOString().split("T")[0]}
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Select Time</label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              >
                <option value="">Choose time</option>
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
              </select>
            </div>

          </div>

          <label>Reason for Visit</label>
          <textarea
            name="reason"
            placeholder="Briefly describe why you need an appointment"
            value={formData.reason}
            onChange={handleChange}
            rows="4"
          />

          <div className="booking-note">
            <strong>Note:</strong> This is a frontend demo.
            The selected time is a request, not a confirmed
            hospital appointment. Actual availability must
            be verified by the hospital backend.
          </div>

          <button type="submit" className="booking-submit">
            Submit Appointment Request
          </button>

        </form>
      </div>
    </div>
  );
}

export default AppointmentBooking;