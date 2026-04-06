import React from 'react';
import './css/HowItWorks.css';

function HowItWorks() {
  return (
    <section id="how-it-works" className="how-it-works-section py-5">
      <div className="container">
        <div className="row justify-content-center text-center mb-5" data-aos="fade-up">
          <div className="col-lg-8">
            <h2 className="how-it-works-title mb-3">
              How It Works
            </h2>
            <p className="how-it-works-intro">
              Getting expert advice has never been easier. Just follow these simple steps.
            </p>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Step 1 */}
          <div className="col-lg-3 col-md-6 text-center position-relative" data-aos="fade-up" data-aos-delay="200">
            <div className="step-card h-100 p-4">
              <div className="step-number">1</div>
              <div className="step-icon-wrapper mb-3">
                <i className="bi bi-chat-square-text-fill"></i>
              </div>
              <h5 className="step-title fw-bold">Ask</h5>
              <p className="step-text">Submit your query via text, voice, or image.</p>
            </div>
            <div className="step-line d-none d-lg-block"></div>
          </div>
          
          {/* Step 2 */}
          <div className="col-lg-3 col-md-6 text-center position-relative" data-aos="fade-up" data-aos-delay="400">
            <div className="step-card h-100 p-4">
              <div className="step-number">2</div>
              <div className="step-icon-wrapper mb-3">
                <i className="bi bi-cpu-fill"></i>
              </div>
              <h5 className="step-title fw-bold">Analyze</h5>
              <p className="step-text">Our AI engine processes your request instantly.</p>
            </div>
            <div className="step-line d-none d-lg-block"></div>
          </div>

          {/* Step 3 */}
          <div className="col-lg-3 col-md-6 text-center position-relative" data-aos="fade-up" data-aos-delay="600">
            <div className="step-card h-100 p-4">
              <div className="step-number">3</div>
              <div className="step-icon-wrapper mb-3">
                <i className="bi bi-lightbulb-fill"></i>
              </div>
              <h5 className="step-title fw-bold">Get Advice</h5>
              <p className="step-text">Receive a clear, tailored, and reliable answer.</p>
            </div>
            <div className="step-line d-none d-lg-block"></div>
          </div>

          {/* Step 4 */}
          <div className="col-lg-3 col-md-6 text-center" data-aos="fade-up" data-aos-delay="800">
            <div className="step-card h-100 p-4">
              <div className="step-number">4</div>
              <div className="step-icon-wrapper mb-3">
                <i className="bi bi-headset"></i>
              </div>
              <h5 className="step-title fw-bold">Connect</h5>
              <p className="step-text">For complex issues, connect with a local expert.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;