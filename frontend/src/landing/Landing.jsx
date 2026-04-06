import React, { useEffect, useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import AOS from "aos";
import "aos/dist/aos.css";
import Contact from "./Contact";
import Features from "./Features";
import Testimonials from "./Testimonials";
import HowItWorks from "./HowItWorks";
import CallToAction from "./CallToAction";
import Footer from "./Footer";
import Login from "./Login";

export default function Landing() {
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
    });
    AOS.refresh();
  }, []);

  const handleLoginClick = (e) => {
    e.preventDefault();
    setShowLogin(true);
  };

  const handleCloseLogin = () => {
    setShowLogin(false);
  };

  // Add/remove a class to the body for the blur effect
  useEffect(() => {
    if (showLogin) {
      document.body.classList.add("blur-background");
    } else {
      document.body.classList.remove("blur-background");
    }
  }, [showLogin]);

  return (
    <>
      <Header onLoginClick={handleLoginClick} />
      <Hero onLoginClick={handleLoginClick} />  {/* ✅ pass it here too */}
      <About />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CallToAction />
      <Contact />
      <Footer />

      {/* ✅ Conditionally render the Login modal */}
      {showLogin && <Login onClose={handleCloseLogin} />}
    </>
  );
}
