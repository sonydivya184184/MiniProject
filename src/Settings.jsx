import React, { useState } from "react";
import {
  Settings as SettingsIcon,
  Building2,
  Mic,
  Bell,
  ShieldCheck,
  Save,
  RotateCcw
} from "lucide-react";
import "./Settings.css";

const defaultSettings = {
  hospitalName: "Voice Peer Hospital",
  address: "Bengaluru, Karnataka",
  phone: "",
  email: "",
  openingHours: "24/7",
  voiceEnabled: true,
  voiceResponses: true,
  language: "English",
  appointmentAlerts: true,
  emergencyAlerts: true,
  emailNotifications: false,
  sessionTimeout: "30"
};

function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("voicePeerAdminSettings");
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value
    }));
    setMessage("");
  };

  const handleSave = () => {
    localStorage.setItem(
      "voicePeerAdminSettings",
      JSON.stringify(settings)
    );
    setMessage("Settings saved successfully!");
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings?"
    );

    if (confirmed) {
      setSettings(defaultSettings);
      localStorage.removeItem("voicePeerAdminSettings");
      setMessage("Settings restored to default.");
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <div>
          <span className="settings-eyebrow">ADMIN CONTROL PANEL</span>
          <h2>System Settings</h2>
          <p>Manage hospital information and application preferences.</p>
        </div>
        <div className="settings-heading-icon">
          <SettingsIcon size={25} />
        </div>
      </div>

      {message && (
        <div className="settings-message">
          {message}
        </div>
      )}

      <section className="settings-card">
        <div className="settings-section-title">
          <Building2 size={21} />
          <div>
            <h3>Hospital Information</h3>
            <p>Manage your hospital's basic information.</p>
          </div>
        </div>

        <div className="settings-form-grid">
          <label>
            Hospital Name
            <input
              value={settings.hospitalName}
              onChange={(e) => updateSetting("hospitalName", e.target.value)}
              placeholder="Enter hospital name"
            />
          </label>

          <label>
            Contact Number
            <input
              value={settings.phone}
              onChange={(e) => updateSetting("phone", e.target.value)}
              placeholder="Enter contact number"
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              value={settings.email}
              onChange={(e) => updateSetting("email", e.target.value)}
              placeholder="Enter hospital email"
            />
          </label>

          <label>
            Opening Hours
            <input
              value={settings.openingHours}
              onChange={(e) => updateSetting("openingHours", e.target.value)}
              placeholder="Example: 24/7"
            />
          </label>

          <label className="settings-full-width">
            Hospital Address
            <textarea
              value={settings.address}
              onChange={(e) => updateSetting("address", e.target.value)}
              placeholder="Enter hospital address"
              rows="3"
            />
          </label>
        </div>
      </section>

      <section className="settings-card">
        <div className="settings-section-title">
          <Mic size={21} />
          <div>
            <h3>Voice Assistant Settings</h3>
            <p>Control voice assistant preferences.</p>
          </div>
        </div>

        <div className="settings-options">
          <div className="settings-option">
            <div>
              <strong>Enable Voice Assistant</strong>
              <p>Allow users to interact using voice.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.voiceEnabled}
              onChange={(e) => updateSetting("voiceEnabled", e.target.checked)}
            />
          </div>

          <div className="settings-option">
            <div>
              <strong>Voice Responses</strong>
              <p>Allow the assistant to speak responses aloud.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.voiceResponses}
              onChange={(e) => updateSetting("voiceResponses", e.target.checked)}
            />
          </div>

          <label className="settings-language">
            Default Language
            <select
              value={settings.language}
              onChange={(e) => updateSetting("language", e.target.value)}
            >
              <option>English</option>
              <option>Kannada</option>
              <option>Hindi</option>
              <option>Telugu</option>
            </select>
          </label>
        </div>
      </section>

      <section className="settings-card">
        <div className="settings-section-title">
          <Bell size={21} />
          <div>
            <h3>Notification Preferences</h3>
            <p>Choose which demo notifications are enabled.</p>
          </div>
        </div>

        <div className="settings-options">
          {[
            ["appointmentAlerts", "Appointment Updates", "Booking confirmations and changes."],
            ["emergencyAlerts", "Emergency Alerts", "Emergency-related alerts."],
            ["emailNotifications", "Email Notifications", "Email notification preference."]
          ].map(([key, title, description]) => (
            <div className="settings-option" key={key}>
              <div>
                <strong>{title}</strong>
                <p>{description}</p>
              </div>
              <input
                type="checkbox"
                checked={settings[key]}
                onChange={(e) => updateSetting(key, e.target.checked)}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="settings-card">
        <div className="settings-section-title">
          <ShieldCheck size={21} />
          <div>
            <h3>Security Preferences</h3>
            <p>Set the preferred demo session duration.</p>
          </div>
        </div>

        <label className="settings-language">
          Session Timeout
          <select
            value={settings.sessionTimeout}
            onChange={(e) => updateSetting("sessionTimeout", e.target.value)}
          >
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="60">60 minutes</option>
            <option value="120">2 hours</option>
          </select>
        </label>
      </section>

      <div className="settings-actions">
        <button className="settings-reset-btn" onClick={handleReset}>
          <RotateCcw size={17} />
          Reset Defaults
        </button>

        <button className="settings-save-btn" onClick={handleSave}>
          <Save size={17} />
          Save Settings
        </button>
      </div>

      <p className="settings-demo-note">
        Demo mode: Settings are saved in this browser only. Backend integration
        is required for hospital-wide settings and real notifications.
      </p>
    </div>
  );
}

export default Settings;