import React from 'react';
import './css/About.css';

function About() {
  return (
    <section id="about" className="about-section py-5">
      <div className="container">
        <div className="row justify-content-center text-center mb-5" data-aos="fade-up">
          <div className="col-lg-8">
            <h2 className="about-title mb-3">
              The Problem We're Solving
            </h2>
            <p className="about-intro">
              Farmers often face critical questions related to pests, weather, and market trends, but timely, expert advice is rarely accessible. Existing support systems are overburdened and lack the scale to support individual needs across diverse regions and languages.
            </p>
          </div>
        </div>
        
        <div className="row justify-content-center text-center mb-4" data-aos="fade-up" data-aos-delay="200">
          <div className="col-lg-8">
            <h2 className="about-title mb-3">
              Our Solution
            </h2>
            <p className="about-intro">
              We're building a "Digital Krishi Officer" that uses AI to bridge the gap between farmers and expert knowledge, providing instant, personalized support.
            </p>
          </div>
        </div>
        
        <div className="row g-4 text-center">
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
            <div className="card h-100 p-4 service-card shadow-lg border-0">
              <div className="card-body d-flex flex-column align-items-center">
                <div className="card-icon mb-3">
                  <i className="bi bi-chat-dots-fill"></i>
                </div>
                <h5 className="card-title fw-bold">Natural Language Support</h5>
                <p className="card-text">
                  Farmers can ask queries in their own language (Malayalam) via text or voice. Our system understands their intent, not just keywords.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="550">
            <div className="card h-100 p-4 service-card shadow-lg border-0">
              <div className="card-body d-flex flex-column align-items-center">
                <div className="card-icon mb-3">
                  <i className="bi bi-image-fill"></i>
                </div>
                <h5 className="card-title fw-bold">Multimodal AI Engine</h5>
                <p className="card-text">
                  Our AI can diagnose crop diseases from images and provide tailored, context-aware advice, drawing from local agri-data.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="700">
            <div className="card h-100 p-4 service-card shadow-lg border-0">
              <div className="card-body d-flex flex-column align-items-center">
                <div className="card-icon mb-3">
                  <i className="bi bi-person-lines-fill"></i>
                </div>
                <h5 className="card-title fw-bold">Expert Escalation</h5>
                <p className="card-text">
                  For complex issues, our system seamlessly escalates queries to local Agri Officers, providing them with full context and initial suggestions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;