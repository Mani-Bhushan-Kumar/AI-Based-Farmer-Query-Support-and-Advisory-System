import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

function Header({ onLoginClick }) {
  const [imageError, setImageError] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-400 font-poppins ${
        scrolled
          ? "bg-gradient-to-r from-green-900 via-green-700 to-green-400 shadow-lg py-2"
          : "bg-transparent py-3"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <HashLink smooth to="#home" className="flex items-center font-bold">
          {!imageError ? (
            <img
              src="/images/logo.png"
              alt="FarmPulse Logo"
              className="h-10 mr-2"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex items-center gap-2">
              <span>🌾</span>
              <span className="text-xl font-playfair font-extrabold uppercase tracking-wide text-yellow-400">
                FarmPulse
              </span>
            </div>
          )}
        </HashLink>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>

        {/* Menu */}
        <div
          className={`flex-col md:flex-row md:flex md:items-center gap-6 absolute md:static top-full left-0 w-full md:w-auto p-3 md:p-0 bg-transparent md:bg-transparent ${
            menuOpen ? "flex" : "hidden md:flex"
          }`}
        >
          <HashLink smooth to="#home" className="text-white text-lg font-semibold relative">
            Home
          </HashLink>
          <Link
            to="https://earth-village-square.lovable.app"
            className="text-white text-lg font-semibold relative"
          >
            FarmConnect
          </Link>
          <HashLink smooth to="#about" className="text-white text-lg font-semibold relative">
            About Us
          </HashLink>
          <HashLink smooth to="#features" className="text-white text-lg font-semibold relative">
            Features
          </HashLink>
          <HashLink smooth to="#contact" className="text-white text-lg font-semibold relative">
            Contact
          </HashLink>

          {/* Language Selector */}
          <select className="w-36 rounded-lg border-none font-medium text-base p-1">
            <option>🌐 English</option>
            <option>മലയാളം</option>
            <option>हिंदी</option>
          </select>

          {/* Login Button */}
          <button
            onClick={onLoginClick}
            className="bg-yellow-400 text-green-900 px-4 py-2 rounded-full font-bold shadow-md"
          >
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Header;
