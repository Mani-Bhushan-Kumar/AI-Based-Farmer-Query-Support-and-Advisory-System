import React from 'react';
import './css/Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact-section py-5">
      {/* Dynamic background pattern container */}
      <div className="contact-bg-pattern"></div> 

      <div className="container position-relative z-index-2"> {/* This div already has z-index-2 */}
        <div className="row justify-content-center text-center mb-5" data-aos="fade-up">
          <div className="col-lg-8">
            <h2 className="contact-title mb-3">
              Get in Touch
            </h2>
            <p className="contact-intro">
              Have a question or a suggestion? We'd love to hear from you! Reach out to us through the form below or using our contact details.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {/* Contact Information Section */}
          <div className="col-lg-5" data-aos="fade-right" data-aos-delay="200">
            <div className="contact-info-card h-100 p-4 shadow-lg border-0">
              <h4 className="fw-bold mb-4 gradient-text">Our Details</h4>
              <ul className="list-unstyled contact-details">
                <li className="mb-3">
                  <i className="bi bi-geo-alt-fill me-3"></i>
                  Krishi Bhavan, Trivandrum, Kerala, India
                </li>
                <li className="mb-3">
                  <i className="bi bi-envelope-fill me-3"></i>
                  support@farmpulse.com
                </li>
                <li className="mb-3">
                  <i className="bi bi-telephone-fill me-3"></i>
                  +91 12345 67890
                </li>
              </ul>
              <div className="social-media mt-4">
                <a href="#" className="social-icon me-3"><i className="bi bi-facebook"></i></a>
                <a href="#" className="social-icon me-3"><i className="bi bi-twitter"></i></a>
                <a href="#" className="social-icon me-3"><i className="bi bi-linkedin"></i></a>
                <a href="#" className="social-icon"><i className="bi bi-instagram"></i></a>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="col-lg-7" data-aos="fade-left" data-aos-delay="400">
            <div className="contact-form-card h-100 p-4 shadow-lg border-0">
              <h4 className="fw-bold mb-4 gradient-text">Send Us a Message</h4>
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea className="form-control" id="message" rows="4" placeholder="Your message here..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary contact-btn w-100">
                  <i className="bi bi-send-fill me-2"></i> Submit Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;