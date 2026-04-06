import React from 'react';
import { HashLink } from "react-router-hash-link"; // ✅ Import HashLink
import './css/Footer.css';

function Footer() {
  return (
    <footer className="footer-section text-white py-4">
      <div className="container">
        <div className="row">
          {/* Brand Info */}
          <div className="col-md-4 mb-3 mb-md-0" data-aos="fade-up">
            <h5 className="footer-heading mb-3">Digital Krishi Officer</h5>
            <p className="footer-text">
              Making expert farming advice instantly accessible to all.
            </p>
          </div>

          {/* Quick Links */}
          <div
            className="col-md-4 mb-3 mb-md-0"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <h5 className="footer-heading mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <HashLink smooth to="#about" className="footer-link">
                  About Us
                </HashLink>
              </li>
              <li>
                <HashLink smooth to="#features" className="footer-link">
                  Features
                </HashLink>
              </li>
              <li>
                <HashLink smooth to="#testimonials" className="footer-link">
                  Testimonials
                </HashLink>
              </li>
              <li>
                <HashLink smooth to="#contact" className="footer-link">
                  Contact
                </HashLink>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div
            className="col-md-4"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <h5 className="footer-heading mb-3">Connect With Us</h5>
            <div className="social-icons mb-3">
              <a href="#" className="social-icon">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-instagram"></i>
              </a>
            </div>
            <p className="footer-text">© 2025 FarmPulse. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;