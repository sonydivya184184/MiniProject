import React, { useState } from "react";
import {
  UserRound, Mail, Phone, MapPin, CalendarDays,
  Droplets, Pencil, Save, ArrowLeft, ShieldCheck
} from "lucide-react";
import "./PatientProfile.css";

function PatientProfile({ onBack, userId = "PAT001" }) {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    age: "28",
    gender: "Male",
    bloodGroup: "O+",
    address: "Bengaluru, Karnataka",
    emergencyContact: "+91 98765 12345"
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setEditing(false);
    alert("Profile updated successfully! (Demo)");
  };

  return (
    <div className="patient-profile">
      <div className="profile-top">
        <button className="profile-back" onClick={onBack}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
        <button
          className="profile-edit"
          onClick={() => editing ? handleSave() : setEditing(true)}
        >
          {editing ? <Save size={17} /> : <Pencil size={17} />}
          {editing ? "Save Changes" : "Edit Profile"}
        </button>
      </div>

      <div className="profile-heading">
        <div>
          <span className="profile-eyebrow">MY ACCOUNT</span>
          <h2>Patient Profile</h2>
          <p>Manage your personal and contact information.</p>
        </div>
      </div>

      <div className="profile-main-card">
        <div className="profile-banner">
          <div className="profile-avatar">
            <UserRound size={42} />
          </div>
          <div>
            <h3>{profile.name}</h3>
            <p>Patient ID: {userId}</p>
            <span className="profile-verified">
              <ShieldCheck size={14} /> Demo Profile
            </span>
          </div>
        </div>

        <div className="profile-fields">
          {[
            ["name", "Full Name", UserRound],
            ["email", "Email Address", Mail],
            ["phone", "Phone Number", Phone],
            ["age", "Age", CalendarDays],
            ["gender", "Gender", UserRound],
            ["bloodGroup", "Blood Group", Droplets],
            ["address", "Address", MapPin],
            ["emergencyContact", "Emergency Contact", Phone]
          ].map(([key, label, Icon]) => (
            <div className="profile-field" key={key}>
              <label>{label}</label>
              <div className="profile-input-wrap">
                <Icon size={17} />
                <input
                  name={key}
                  value={profile[key]}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="profile-note">
          This is sample profile information for the frontend demonstration.
          Real patient information will be connected through the hospital backend.
        </p>
      </div>
    </div>
  );
}

export default PatientProfile;