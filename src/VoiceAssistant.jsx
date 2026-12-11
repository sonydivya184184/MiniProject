import React, { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  Mic,
  MicOff,
  Send,
  Volume2,
  Languages,
  Bot,
  User,
  Phone,
  CalendarDays,
  Stethoscope,
  Clock,
  Sparkles
} from "lucide-react";

import "./VoiceAssistant.css";

function VoiceAssistant({ onBack }) {
  const [language, setLanguage] = useState("en-IN");
  const [isListening, setIsListening] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! Welcome to Voice Peer. I'm your hospital assistant. How can I help you today?"
    }
  ]);

  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages]);

  const getWelcomeMessage = () => {
    return language === "kn-IN"
      ? "ನಮಸ್ಕಾರ! Voice Peer ಗೆ ಸ್ವಾಗತ. ನಾನು ನಿಮ್ಮ ಆಸ್ಪತ್ರೆಯ ಸಹಾಯಕ. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?"
      : "Hello! Welcome to Voice Peer. How can I help you today?";
  };

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition is not supported in this browser. Please try Google Chrome."
      );
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript;

      setInput(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const speakMessage = (text) => {
    if (!("speechSynthesis" in window)) {
      alert("Speech output is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = language;
    speech.rate = 0.95;

    window.speechSynthesis.speak(speech);
  };

  const getAIResponse = (message) => {
    const query = message.toLowerCase();

    if (
      query.includes("appointment") ||
      query.includes("book") ||
      query.includes("ಅಪಾಯಿಂಟ್ಮೆಂಟ್") ||
      query.includes("ಬುಕ್")
    ) {
      return language === "kn-IN"
        ? "ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬುಕ್ ಮಾಡಲು, ದಯವಿಟ್ಟು Book Appointment ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ."
        : "You can request an appointment through the Book Appointment section. Please select a department, doctor and preferred time.";
    }

    if (
      query.includes("doctor") ||
      query.includes("ದಾಕ್ಟರ್") ||
      query.includes("ವೈದ್ಯ")
    ) {
      return language === "kn-IN"
        ? "ನಮ್ಮ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ವಿವಿಧ ವಿಭಾಗಗಳ ವೈದ್ಯರು ಲಭ್ಯವಿದ್ದಾರೆ. Find Doctors ವಿಭಾಗದಲ್ಲಿ ವೈದ್ಯರನ್ನು ನೋಡಬಹುದು."
        : "You can explore available doctors and their departments in the Find Doctors section.";
    }

    if (
      query.includes("emergency") ||
      query.includes("ambulance") ||
      query.includes("ತುರ್ತು")
    ) {
      return language === "kn-IN"
        ? "ಇದು ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಾಗಿದ್ದರೆ ತಕ್ಷಣ 108 ಗೆ ಕರೆ ಮಾಡಿ."
        : "If this is a medical emergency in India, please call 108 immediately.";
    }

    if (
      query.includes("time") ||
      query.includes("waiting") ||
      query.includes("ಕಾಯುವ")
    ) {
      return language === "kn-IN"
        ? "ನಿಮ್ಮ ಕಾಯುವ ಪಟ್ಟಿಯ ವಿವರಗಳನ್ನು Waiting List ವಿಭಾಗದಲ್ಲಿ ಪರಿಶೀಲಿಸಬಹುದು."
        : "You can check your waiting list information in the Waiting List section.";
    }

    return language === "kn-IN"
      ? "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಅಪಾಯಿಂಟ್ಮೆಂಟ್, ವೈದ್ಯರು ಅಥವಾ ಆಸ್ಪತ್ರೆಯ ಸೇವೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ."
      : "I'm here to help with appointments, doctors and hospital services. Could you please tell me a little more?";
  };

  const sendMessage = (text = input) => {
    const message = text.trim();

    if (!message) return;

    setMessages((previous) => [
      ...previous,
      {
        sender: "user",
        text: message
      }
    ]);

    setInput("");

    const response = getAIResponse(message);

    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          sender: "ai",
          text: response
        }
      ]);
    }, 600);
  };

  const suggestions = [
    {
      icon: CalendarDays,
      text: "I want to book an appointment"
    },
    {
      icon: Stethoscope,
      text: "Find available doctors"
    },
    {
      icon: Clock,
      text: "Check waiting list"
    },
    {
      icon: Phone,
      text: "Emergency assistance"
    }
  ];

  return (
    <div className="voice-assistant-page">

      <div className="voice-assistant-header">

        <button
          className="voice-back-button"
          onClick={onBack}
        >
          <ArrowLeft size={19} />
          Back to Dashboard
        </button>

        <div className="voice-header-brand">
          <div className="voice-brand-icon">
            <Bot size={23} />
          </div>

          <div>
            <h2>Voice Peer AI</h2>
            <span>
              <i className="voice-online-dot"></i>
              Assistant available
            </span>
          </div>
        </div>

        <div className="voice-language">
          <Languages size={18} />

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en-IN">English</option>
            <option value="kn-IN">ಕನ್ನಡ</option>
            <option value="hi-IN">हिन्दी</option>
          </select>
        </div>

      </div>


      <div className="voice-assistant-body">

        <div className="voice-intro">

          <div className="voice-ai-avatar">
            <Bot size={36} />
            <span></span>
          </div>

          <span className="voice-powered-label">
            <Sparkles size={14} />
            INTELLIGENT HOSPITAL ASSISTANT
          </span>

          <h1>Your Healthcare, Your Voice.</h1>

          <p>
            Speak naturally. I'll help you navigate hospital
            services and make your healthcare experience easier.
          </p>

        </div>


        <div className="voice-chat-container">

          <div className="voice-chat-heading">
            <div>
              <h3>Conversation</h3>
              <p>Talk to your hospital assistant</p>
            </div>

            <span className="voice-chat-status">
              <i></i>
              Online
            </span>
          </div>


          <div className="voice-messages">

            {messages.map((message, index) => (

              <div
                key={index}
                className={`voice-message-row ${
                  message.sender === "user"
                    ? "user-message-row"
                    : ""
                }`}
              >

                <div className="voice-message-avatar">
                  {message.sender === "ai" ? (
                    <Bot size={18} />
                  ) : (
                    <User size={18} />
                  )}
                </div>

                <div className="voice-message-content">

                  <div className="voice-message-name">
                    {message.sender === "ai"
                      ? "Voice Peer AI"
                      : "You"}
                  </div>

                  <div className="voice-message-bubble">
                    {message.text}
                  </div>

                  {message.sender === "ai" && (
                    <button
                      className="voice-speak-button"
                      onClick={() => speakMessage(message.text)}
                      title="Listen to response"
                    >
                      <Volume2 size={15} />
                      Listen
                    </button>
                  )}

                </div>

              </div>

            ))}

            <div ref={messagesEndRef} />

          </div>


          <div className="voice-suggestions">

            <p>TRY ASKING</p>

            <div className="voice-suggestion-list">

              {suggestions.map((item, index) => {
                const Icon = item.icon;

                return (
                  <button
                    key={index}
                    onClick={() => sendMessage(item.text)}
                  >
                    <Icon size={15} />
                    {item.text}
                  </button>
                );
              })}

            </div>

          </div>


          <div className="voice-input-area">

            <button
              className={`voice-mic-button ${
                isListening ? "listening" : ""
              }`}
              onClick={startListening}
              title="Start voice input"
            >
              {isListening ? (
                <MicOff size={22} />
              ) : (
                <Mic size={22} />
              )}
            </button>

            <div className="voice-text-input">

              <input
                type="text"
                placeholder={
                  isListening
                    ? "Listening..."
                    : "Type your message here..."
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
              />

            </div>

            <button
              className="voice-send-button"
              onClick={() => sendMessage()}
              disabled={!input.trim()}
            >
              <Send size={19} />
            </button>

          </div>

          <p className="voice-privacy-note">
            <span>🔒</span>
            Your conversation is for hospital assistance.
            Do not share sensitive medical information in this demo.
          </p>

        </div>

      </div>

    </div>
  );
}

export default VoiceAssistant;