import React from 'react';
import './css/CallToAction.css';

function CallToAction() {
  return (
    <section className="cta-section py-5">
      <div className="container text-center text-white" data-aos="zoom-in">
        <h2 className="cta-title mb-3">
          Ready to transform your farm?
        </h2>
        <p className="cta-subtitle mb-4">
          Join a growing community of farmers and get instant, smart advice.
        </p>
        <a href="#contact" className="btn cta-btn">
          Get Started Now
        </a>
      </div>
    </section>
  );
}

export default CallToAction;