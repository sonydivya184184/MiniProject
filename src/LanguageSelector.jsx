import React, { useState } from "react";
import {
  Languages,
  Check,
  Globe
} from "lucide-react";
import "./LanguageSelector.css";

const languages = [
  { code: "en", name: "English", native: "English", symbol: "EN" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ", symbol: "ಕ" },
  { code: "hi", name: "Hindi", native: "हिन्दी", symbol: "हि" },
  { code: "te", name: "Telugu", native: "తెలుగు", symbol: "తె" }
];

function LanguageSelector({ onLanguageChange }) {
  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    return localStorage.getItem("voicePeerLanguage") || "en";
  });

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
    localStorage.setItem("voicePeerLanguage", language);

    window.dispatchEvent(
      new CustomEvent("voicePeerLanguageChanged", {
        detail: { language }
      })
    );

    if (onLanguageChange) {
      onLanguageChange(language);
    }
  };

  return (
    <div className="language-selector-page">
      <div className="language-selector-header">
        <div>
          <span className="language-eyebrow">PERSONALIZATION</span>
          <h2>Choose Your Language</h2>
          <p>Select your preferred language for the Voice Peer experience.</p>
        </div>

        <div className="language-header-icon">
          <Languages size={27} />
        </div>
      </div>

      <div className="language-current-card">
        <div className="language-current-icon">
          <Globe size={23} />
        </div>

        <div>
          <span>Currently Selected</span>
          <h3>
            {languages.find((item) => item.code === selectedLanguage)?.native ||
              "English"}
          </h3>
        </div>

        <div className="language-active-status">
          <Check size={15} />
          Active
        </div>
      </div>

      <div className="language-options-grid">
        {languages.map((language) => (
          <button
            type="button"
            key={language.code}
            className={`language-option ${
              selectedLanguage === language.code ? "selected" : ""
            }`}
            onClick={() => handleLanguageChange(language.code)}
          >
            <div className="language-symbol">
              {language.symbol}
            </div>

            <div className="language-option-details">
              <h3>{language.name}</h3>
              <p>{language.native}</p>
            </div>

            {selectedLanguage === language.code && (
              <div className="language-check">
                <Check size={17} />
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="language-info">
        <Languages size={19} />
        <div>
          <strong>Language Preference Saved</strong>
          <p>
            Your selection is saved in this browser. Connecting this setting
            to the entire website and voice assistant requires translation
            dictionaries and backend integration where applicable.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LanguageSelector;