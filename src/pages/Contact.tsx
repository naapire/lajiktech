import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import CTA from "../components/CTA";
import logo from "../assets/logo.png";

const navLinks = [
  { label: "Home", path: "/home" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "Volunteer", path: "/volunteer" },
  { label: "Contact", path: "/contact" },
];

export default function Contact() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen font-sans bg-white">

      {/* ══ HERO with Navbar ══ */}
      <section className="bg-[#f0eaf8] flex flex-col">

        {/* Navbar */}
        <nav className="w-full">
          <div className="max-w-7xl mx-auto px-10 py-6 flex items-center justify-between">
            <Link to="/">
              <img src={logo} alt="LajikTech Logo" className="h-16 w-auto object-contain" />
            </Link>

            <ul className="hidden md:flex items-center gap-10 text-[17px]">
              {navLinks.map(({ label, path }) => (
                <li key={label}>
                  <Link
                    to={path}
                    className={`no-underline hover:text-purple-500 transition ${
                      location.pathname === path
                        ? "text-purple-500 font-medium"
                        : "text-gray-800"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <Link to="/contact">
                <button className="hidden md:block border-2 border-purple-500 text-purple-600 px-10 py-3 rounded-xl text-[16px] font-semibold hover:bg-purple-500 hover:text-white transition">
                  Get Started
                </button>
              </Link>
              <button
                className="md:hidden text-2xl text-gray-800"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                ☰
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="md:hidden px-8 py-5 flex flex-col gap-4 bg-white border-t border-gray-100">
              {navLinks.map(({ label, path }) => (
                <Link
                  key={label}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base no-underline hover:text-purple-500 transition ${
                    location.pathname === path ? "text-purple-500 font-medium" : "text-gray-800"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                <button className="border-2 border-purple-500 text-purple-600 px-8 py-3 rounded-xl text-base font-semibold w-fit hover:bg-purple-500 hover:text-white transition">
                  Get Started
                </button>
              </Link>
            </div>
          )}
        </nav>

        {/* Hero text */}
        <div className="text-center py-28 px-6">
          <div className="w-16 h-[3px] bg-purple-500 mx-auto mb-8" />
          <h1 className="text-6xl md:text-7xl font-extrabold text-[#1a0f1f] mb-6">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're here to assist you with your tech needs at LajikTech. Reach out to us today!
          </p>
        </div>

      </section>

      {/* ══ MAP + CONTACT INFO ══ */}
      <section className="max-w-7xl mx-auto px-10 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Google Map */}
          <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-[620px]">
            <iframe
              title="LajikTech Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124527.38861261565!2d32.4615!3d15.5007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x168e9b4e6b0b0b0b%3A0x0!2sKhartoum%2C%20Sudan!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-10 pt-4">
            <div>
              <h2 className="text-4xl font-extrabold text-[#1a0f1f] mb-4">Reach Out to Us</h2>
              <div className="w-14 h-[3px] bg-purple-500 mb-6" />
              <p className="text-gray-600 leading-relaxed text-lg">
                Have questions or need support? Our dedicated team is ready to help you achieve your goals.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#1a0f1f] mb-2">Phone</h3>
              <p className="text-gray-600 text-lg">+211 922 050 623</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#1a0f1f] mb-2">Email</h3>
              <a href="mailto:info@lajiktech.com" className="text-gray-600 text-lg hover:text-purple-600 transition-colors">
                info@lajiktech.com
              </a>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#1a0f1f] mb-2">Address</h3>
              <p className="text-gray-600 text-lg">Kigali, Rwanda and Khartoum, Sudan</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#1a0f1f] mb-4">Social Media</h3>
              <div className="flex items-center gap-4">
                <a href="#" className="w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-purple-500 hover:text-purple-600 transition-all duration-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
                  </svg>
                </a>
                <a href="#" className="w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-purple-500 hover:text-purple-600 transition-all duration-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />

    </div>
  );
}