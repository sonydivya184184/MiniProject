import React from "react";
import {
  ArrowLeft, MapPin, Phone, Clock, Mail,
  HeartPulse, Stethoscope, Ambulance, CalendarDays,
  Navigation
} from "lucide-react";
import "./HospitalInformation.css";

function HospitalInformation({ onBack }) {
  const departments = [
    "Cardiology",
    "General Medicine",
    "Neurology",
    "Orthopedics",
    "Dermatology",
    "Pediatrics",
    "Gynecology",
    "Emergency Care"
  ];

  return (
    <div className="hospital-information">
      <button className="hospital-back" onClick={onBack}>
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="hospital-hero">
        <div className="hospital-hero-icon">
          <HeartPulse size={34} />
        </div>
        <span>VOICE PEER HEALTHCARE</span>
        <h2>Hospital Information</h2>
        <p>
          Everything you need to know about hospital services,
          departments and patient support.
        </p>
      </div>

      <div className="hospital-info-grid">
        <div className="hospital-info-card">
          <div className="hospital-card-icon"><MapPin /></div>
          <h3>Hospital Address</h3>
          <p>Voice Peer Multispeciality Hospital</p>
          <span>Bengaluru, Karnataka, India</span>
        </div>

        <div className="hospital-info-card">
          <div className="hospital-card-icon"><Phone /></div>
          <h3>Contact Number</h3>
          <p>+91 80000 00000</p>
          <span>Demo contact number</span>
        </div>

        <div className="hospital-info-card">
          <div className="hospital-card-icon"><Clock /></div>
          <h3>Working Hours</h3>
          <p>Outpatient: 9 AM – 6 PM</p>
          <span>Emergency: 24/7 (demo information)</span>
        </div>

        <div className="hospital-info-card">
          <div className="hospital-card-icon"><Mail /></div>
          <h3>Email Support</h3>
          <p>support@voicepeer.demo</p>
          <span>Sample email for project demo</span>
        </div>
      </div>

      <section className="hospital-section">
        <div className="hospital-section-heading">
          <Stethoscope size={23} />
          <div>
            <h3>Our Departments</h3>
            <p>Explore the medical services available.</p>
          </div>
        </div>

        <div className="department-grid">
          {departments.map((department, index) => (
            <div className="department-item" key={department}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h4>{department}</h4>
            </div>
          ))}
        </div>
      </section>

      <section className="hospital-support">
        <div className="support-icon"><Ambulance size={27} /></div>
        <div>
          <h3>Medical Emergency?</h3>
          <p>
            For an immediate medical emergency in India, call the
            emergency response number 112 or ambulance service 108.
          </p>
        </div>
        <a href="tel:108" className="hospital-emergency-btn">
          <Phone size={16} /> Call 108
        </a>
      </section>

      <section className="hospital-section hospital-visit">
        <CalendarDays size={22} />
        <div>
          <h3>Plan Your Visit</h3>
          <p>
            Use the appointment booking feature to request a consultation.
            Your selected appointment requires hospital confirmation.
          </p>
        </div>
      </section>

      <p className="hospital-demo-note">
        Project demonstration content only. Hospital address, contact details,
        departments and timings must be replaced with verified hospital data.
      </p>
    </div>
  );
}

export default HospitalInformation;