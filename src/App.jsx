import React, { useState } from "react";
import "./App.css";

import Login from "./login.jsx";
import PatientDashboard from "./PatientDashboard.jsx";
import ReceptionistDashboard from "./ReceptionistDashboard.jsx";
import AdminDashboard from "./AdminDashboard.jsx";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [loggedInRole, setLoggedInRole] = useState(null);
  const [userId, setUserId] = useState("");

  // Handle successful login
  const handleLogin = (role, id) => {
    setLoggedInRole(role);
    setUserId(id);
    setShowLogin(false);
  };

  // Handle logout
  const handleLogout = () => {
    setLoggedInRole(null);
    setUserId("");
    setShowLogin(false);
  };

  // PATIENT DASHBOARD
  if (loggedInRole === "Patient") {
    return (
      <PatientDashboard
        onLogout={handleLogout}
        userId={userId}
      />
    );
  }

  // RECEPTIONIST DASHBOARD
  if (loggedInRole === "Receptionist") {
    return (
      <ReceptionistDashboard
        onLogout={handleLogout}
      />
    );
  }

  // ADMIN DASHBOARD
  if (loggedInRole === "Admin") {
    return (
      <AdminDashboard
        onLogout={handleLogout}
      />
    );
  }

  // LOGIN PAGE
  if (showLogin) {
    return (
      <Login
        onLogin={handleLogin}
        onBack={() => setShowLogin(false)}
      />
    );
  }

  // HOMEPAGE
  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">

        <div className="logo">
          <span className="logo-icon">✚</span>
          Voice Peer
        </div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About Us</a>
        </nav>

        <button
          className="nav-button"
          onClick={() => setShowLogin(true)}
        >
          Get Started
        </button>

      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="hero-label">
            <span className="status-dot"></span>
            SMARTER HEALTHCARE STARTS HERE
          </div>

          <h1>
            Your Hospital.<br />
            Your Voice.<br />
            <span>Your Healthcare Assistant.</span>
          </h1>

          <p className="hero-description">
            Meet Voice Peer, your intelligent AI hospital
            receptionist. Talk naturally, discover doctors,
            explore hospital services and manage appointments
            with the power of your voice.
          </p>

          <div className="hero-actions">

            <button
              className="primary-button"
              onClick={() => setShowLogin(true)}
            >
              Explore Voice Peer <span>→</span>
            </button>

            <a className="outline-button" href="#features">
              Discover Features
            </a>

          </div>

          <div className="hero-trust">
            <span>✓ Easy to use</span>
            <span>✓ Multilingual support</span>
            <span>✓ Patient friendly</span>
          </div>

        </div>

        {/* VOICE ASSISTANT PREVIEW */}
        <div className="assistant-card">

          <div className="card-top">

            <div className="assistant-logo">✚</div>

            <div>
              <h3>Voice Peer Assistant</h3>
              <p>
                <span className="online-dot"></span>
                Online assistant
              </p>
            </div>

            <span className="more-icon">•••</span>

          </div>

          <div className="welcome-message">

            <div className="message-icon">✚</div>

            <div>
              <h3>Hello! 👋</h3>
              <p>
                Welcome to Voice Peer. How can I assist
                you with your healthcare needs today?
              </p>
            </div>

          </div>

          <div className="voice-area">

            <div className="voice-ring">
              <div className="voice-button">
                <span>🎙</span>
              </div>
            </div>

            <h3>Start a conversation</h3>
            <p>Speak naturally. We're here to help.</p>

          </div>

          <div className="suggestions">

            <button onClick={() => setShowLogin(true)}>
              Find a Doctor
            </button>

            <button onClick={() => setShowLogin(true)}>
              Book Appointment
            </button>

            <button onClick={() => setShowLogin(true)}>
              Hospital Information
            </button>

          </div>

          <div className="card-footer">
            <span>Powered by Voice Peer AI</span>
            <span>● Secure experience</span>
          </div>

        </div>

      </section>

      {/* FEATURES SECTION */}
      <section className="features" id="features">

        <div className="section-heading">

          <p>WHAT WE OFFER</p>

          <h2>Healthcare made effortless</h2>

          <span>
            Everything you need to navigate your hospital
            experience in one intelligent platform.
          </span>

        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🎙️</div>
            <h3>Voice Assistance</h3>
            <p>
              Communicate naturally with an intelligent
              healthcare assistant.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🩺</div>
            <h3>Find Doctors</h3>
            <p>
              Explore doctors and hospital departments
              with ease.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Appointments</h3>
            <p>
              Manage appointment requests and scheduling
              through a simple experience.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>Multiple Languages</h3>
            <p>
              Communicate using supported languages,
              including Kannada and English.
            </p>
          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="about" id="about">

        <div>
          <p className="about-label">ABOUT VOICE PEER</p>

          <h2>
            Making hospital experiences simpler for everyone.
          </h2>

          <p>
            Voice Peer brings intelligent voice interaction
            and hospital services together in one accessible
            digital platform.
          </p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <h3>✚ Voice Peer</h3>

        <p>
          Intelligent Healthcare. Natural Conversations.
        </p>

        <p>
          © 2026 Voice Peer. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;