import React, { useState } from "react";
import {
  AlertTriangle,
  Phone,
  MapPin,
  Clock,
  ShieldAlert,
  HeartPulse,
  Ambulance,
  Info
} from "lucide-react";
import "./EmergencySupport.css";

function EmergencySupport() {
  const [location, setLocation] = useState("");
  const [emergencyType, setEmergencyType] = useState("Medical Emergency");

  const handleEmergencyCall = () => {
    window.location.href = "tel:108";
  };

  return (
    <div className="emergency-page">
      <div className="emergency-header">
        <div>
          <span className="emergency-eyebrow">VOICE PEER • EMERGENCY SERVICES</span>
          <h2>Emergency Support</h2>
          <p>Quick access to emergency assistance and hospital support.</p>
        </div>

        <div className="emergency-header-icon">
          <ShieldAlert size={28} />
        </div>
      </div>

      <section className="emergency-alert-banner">
        <div className="emergency-alert-icon">
          <AlertTriangle size={30} />
        </div>

        <div className="emergency-alert-content">
          <h3>Need Immediate Medical Help?</h3>
          <p>
            If someone is experiencing a life-threatening emergency,
            contact emergency services immediately.
          </p>
        </div>

        <button
          className="emergency-call-button"
          onClick={handleEmergencyCall}
        >
          <Phone size={19} />
          Call 108
        </button>
      </section>

      <div className="emergency-info-grid">
        <div className="emergency-info-card">
          <div className="emergency-info-icon red">
            <Ambulance size={23} />
          </div>
          <h3>Ambulance Service</h3>
          <p>Emergency ambulance assistance.</p>
          <button onClick={handleEmergencyCall}>
            <Phone size={15} /> Call 108
          </button>
        </div>

        <div className="emergency-info-card">
          <div className="emergency-info-icon green">
            <HeartPulse size={23} />
          </div>
          <h3>Hospital Assistance</h3>
          <p>Contact the hospital reception for assistance.</p>
          <span className="emergency-demo-label">
            Hospital contact will be configured by admin.
          </span>
        </div>

        <div className="emergency-info-card">
          <div className="emergency-info-icon blue">
            <Clock size={23} />
          </div>
          <h3>Emergency Availability</h3>
          <p>Emergency services may be available 24 hours.</p>
          <span className="emergency-demo-label">
            Confirm availability with your hospital.
          </span>
        </div>
      </div>

      <section className="emergency-request-card">
        <div className="emergency-section-heading">
          <MapPin size={21} />
          <div>
            <h3>Emergency Information</h3>
            <p>Enter basic information to prepare a demo emergency request.</p>
          </div>
        </div>

        <div className="emergency-form">
          <label>
            Emergency Type
            <select
              value={emergencyType}
              onChange={(e) => setEmergencyType(e.target.value)}
            >
              <option>Medical Emergency</option>
              <option>Accident</option>
              <option>Breathing Difficulty</option>
              <option>Other Emergency</option>
            </select>
          </label>

          <label>
            Current Location
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your location"
            />
          </label>
        </div>

        <div className="emergency-request-summary">
          <Info size={17} />
          <p>
            Selected: <strong>{emergencyType}</strong>
            {location.trim() && (
              <> · Location: <strong>{location}</strong></>
            )}
          </p>
        </div>

        <p className="emergency-demo-note">
          This form only displays the entered information. It does not send
          an emergency request or notify hospital staff. Backend integration
          is required for real emergency alerts.
        </p>
      </section>

      <section className="emergency-guidance-card">
        <h3>Important Emergency Guidance</h3>

        <div className="emergency-guidance-item">
          <span>01</span>
          <p>Call 108 immediately for a life-threatening emergency.</p>
        </div>

        <div className="emergency-guidance-item">
          <span>02</span>
          <p>Follow instructions provided by emergency professionals.</p>
        </div>

        <div className="emergency-guidance-item">
          <span>03</span>
          <p>Do not delay emergency care while using this website.</p>
        </div>
      </section>

      <div className="emergency-footer-note">
        <AlertTriangle size={17} />
        <p>
          Voice Peer is an assistance platform, not a medical diagnosis
          service. It cannot replace emergency medical professionals.
        </p>
      </div>
    </div>
  );
}

export default EmergencySupport;