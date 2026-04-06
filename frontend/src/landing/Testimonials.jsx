import React from 'react';
import './css/Testimonials.css';

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section py-5">
      <div className="container">
        <div className="row justify-content-center text-center mb-5" data-aos="fade-up">
          <div className="col-lg-8">
            <h2 className="testimonials-title mb-3">
              What Our Users Say
            </h2>
            <p className="testimonials-intro">
              Hear directly from the farmers and officers whose lives are being transformed by our platform.
            </p>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Testimonial 1: Farmer's Story */}
          <div className="col-lg-6" data-aos="fade-right" data-aos-delay="200">
            <div className="testimonial-card p-4 shadow-sm h-100">
              <div className="d-flex align-items-center mb-3">
                <img
                  src="https://images.unsplash.com/photo-1579684615214-5264b971a93c?crop=entropy&cs=srgb&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3MDAzMzgyNDh8&ixlib=rb-4.0.3&q=85&w=1080"
                  alt="Farmer Testimonial"
                  className="testimonial-img rounded-circle me-3"
                />
                <div>
                  <h5 className="mb-0 fw-bold">Rajan P.</h5>
                  <p className="text-muted small">Farmer, Palakkad</p>
                </div>
              </div>
              <p className="testimonial-text fst-italic">
                "മഴ പ്രവചനവും കൃഷി ഉപദേശവും സമയത്തിന് ലഭിച്ചത് കാരണം എന്‍റെ വിള നഷ്ടപ്പെടാതെ രക്ഷിക്കാൻ കഴിഞ്ഞു. ഇത് ശരിക്കും എൻ്റെ ഡിജിറ്റൽ സഹായിയാണ്!"
                <br />
                <span className="quote-translation small text-muted">
                  (The timely weather forecast and agricultural advice saved my crop from getting ruined. This is truly my digital assistant!)
                </span>
              </p>
            </div>
          </div>

          {/* Testimonial 2: Agri Officer's Quote */}
          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="400">
            <div className="testimonial-card p-4 shadow-sm h-100">
              <div className="d-flex align-items-center mb-3">
                <img
                  src="https://images.unsplash.com/photo-1507003211550-9d8d6d6e7f23?crop=entropy&cs=srgb&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3MDAzMzgyNDh8&ixlib=rb-4.0.3&q=85&w=1080"
                  alt="Agri Officer Testimonial"
                  className="testimonial-img rounded-circle me-3"
                />
                <div>
                  <h5 className="mb-0 fw-bold">Smt. Anitha K.</h5>
                  <p className="text-muted small">Krishi Bhavan Officer, Kollam</p>
                </div>
              </div>
              <p className="testimonial-text fst-italic">
                "ദിവസവും വരുന്ന നൂറുകണക്കിന് ഫോൺ കോളുകൾക്കും ചോദ്യങ്ങൾക്കും ഓട്ടോമാറ്റിക് മറുപടി ലഭിക്കുന്നത് എൻ്റെ ജോലിഭാരം വളരെയധികം കുറയ്ക്കുന്നു. ഇത് ഒരു വിപ്ലവമാണ്."
                <br />
                <span className="quote-translation small text-muted">
                  (The automated responses to hundreds of daily calls and queries have significantly reduced my workload. This is a revolution.)
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;