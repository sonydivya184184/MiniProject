import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin, onBack }) {
  const [role, setRole] = useState("Patient");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const demoUsers = {
    Patient: {
      id: "PAT001",
      password: "Patient@123"
    },
    Receptionist: {
      id: "REC001",
      password: "Reception@123"
    },
    Admin: {
      id: "ADM001",
      password: "Admin@123"
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const selectedUser = demoUsers[role];

    if (
      userId === selectedUser.id &&
      password === selectedUser.password
    ) {
      setError("");
      onLogin(role, userId);
    } else {
      setError("Invalid ID or password. Please try again.");
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">
        <button className="back-button" onClick={onBack}>
          ← Back to Home
        </button>

        <div className="login-welcome">
          <h1>Welcome to Voice Peer</h1>
          <p>
            Your hospital, your voice, your healthcare assistant.
            Access healthcare services with ease.
          </p>
          <div className="login-icon">✚</div>
          <h2>Healthcare Made Simpler</h2>
          <p>
            Connect with your hospital through an intelligent
            voice-powered assistant.
          </p>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">

          <div className="login-logo">✚ Voice Peer</div>

          <h2>Sign In</h2>
          <p className="login-subtitle">
            Select your role and enter your credentials.
          </p>

          <div className="role-selection">
            {["Patient", "Receptionist", "Admin"].map((item) => (
              <button
                key={item}
                type="button"
                className={`role-button ${
                  role === item ? "active" : ""
                }`}
                onClick={() => {
                  setRole(item);
                  setError("");
                  setUserId("");
                  setPassword("");
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin}>
            <label>
              {role === "Patient" ? "Patient ID" :
               role === "Receptionist" ? "Receptionist ID" : "Admin ID"}
            </label>

            <input
              type="text"
              placeholder={`Enter your ${role} ID`}
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="login-error">{error}</p>}

            <button type="submit" className="login-submit">
              Login as {role}
            </button>
          </form>

          <p className="login-footer">
            Secure access for hospital users
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;