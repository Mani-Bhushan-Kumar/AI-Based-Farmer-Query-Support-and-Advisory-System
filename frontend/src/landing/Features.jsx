import React from 'react';
import './css/Features.css';

function Features() {
  return (
    <section id="features" className="features-section py-5">
      <div className="container">
        <div className="row justify-content-center text-center mb-5" data-aos="fade-up">
          <div className="col-lg-8">
            <h2 className="features-title mb-3">
              Features 
            </h2>
            <p className="features-intro">
              Our AI-powered system provides instant, expert-level advice by leveraging a suite of powerful, farmer-focused features.
            </p>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Feature 1: Natural Language Support */}
          <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
            <div className="feature-card h-100 p-4 shadow-sm border-0">
              <div className="card-body text-center">
                <div className="feature-icon-wrapper mb-3">
                  <i className="bi bi-chat-dots"></i>
                </div>
                <h5 className="feature-card-title fw-bold">Natural Language Support</h5>
                <p className="feature-card-text">
                  Ask queries in your own language (Malayalam) using voice or text.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 2: Image Recognition */}
          <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="400">
            <div className="feature-card h-100 p-4 shadow-sm border-0">
              <div className="card-body text-center">
                <div className="feature-icon-wrapper mb-3">
                  <i className="bi bi-camera"></i>
                </div>
                <h5 className="feature-card-title fw-bold">Image Recognition</h5>
                <p className="feature-card-text">
                  Upload a photo of a diseased crop to get an instant diagnosis.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 3: Context-Aware Advice */}
          <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="600">
            <div className="feature-card h-100 p-4 shadow-sm border-0">
              <div className="card-body text-center">
                <div className="feature-icon-wrapper mb-3">
                  <i className="bi bi-geo-alt"></i>
                </div>
                <h5 className="feature-card-title fw-bold">Context-Aware Advice</h5>
                <p className="feature-card-text">
                  Receive personalized advice based on your location, crop, and the current season.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 4: Expert Escalation */}
          <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="800">
            <div className="feature-card h-100 p-4 shadow-sm border-0">
              <div className="card-body text-center">
                <div className="feature-icon-wrapper mb-3">
                  <i className="bi bi-person-check"></i>
                </div>
                <h5 className="feature-card-title fw-bold">Expert Escalation</h5>
                <p className="feature-card-text">
                  For complex issues, get connected to local Agri Officers with full context.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;