import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './css/Hero.css';

const staticTitle = "Your Digital ";
const typingWords = ["Krishi Officer", "Agri-Adviser", "Farming Assistant"];
const fullSubtitle = "Get instant agricultural advice in  your Native language. Ask questions, upload photos, record voice messages.";

function Hero({ onLoginClick }) {
  const [displayedWord, setDisplayedWord] = useState("");
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    let charIndex = 0;
    const currentWord = typingWords[wordIndex];

    const typingInterval = setInterval(() => {
      if (charIndex <= currentWord.length) {
        setDisplayedWord(currentWord.substring(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setWordIndex((prevIndex) => (prevIndex + 1) % typingWords.length);
        }, 1500); // Pause before restarting
      }
    }, 100); // Typing speed

    return () => clearInterval(typingInterval);
  }, [wordIndex]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-video-background">
        <video autoPlay loop muted playsInline className="hero-video">
          <source src="/videos/back.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            {staticTitle}
            <span className="typing-effect-word">{displayedWord}</span>
          </h1>
          <p className="hero-subtitle">
            {fullSubtitle}
          </p>
          <div className="hero-buttons">
            <button
              onClick={onLoginClick}
              className="btn btn-primary hero-btn"
            >
              <i className="bi bi-chat-dots-fill me-2"></i> Start Asking Questions
            </button>
            <Link to="https://pmkisan.gov.in/SearchSNODetails.aspx" className="btn btn-outline-light hero-btn">
              <i className="bi bi-people-fill me-2"></i> Connect with Experts
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;