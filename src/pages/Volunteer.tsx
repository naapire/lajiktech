import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import Blog2 from "../assets/blog2.jpg";

const navLinks = [
  { label: "Home", path: "/home" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "Volunteer", path: "/volunteer" },
  { label: "Contact", path: "/contact" },
];

export default function Volunteer() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const location = useLocation();

  return (
    <div className="min-h-screen font-sans bg-white">

      {/* ══ HERO ══ */}
      <section
        className="relative overflow-hidden min-h-[90vh] flex flex-col"
        style={{
          backgroundImage: `url(${Blog2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Navbar */}
        <nav className="w-full relative z-20">
          <div className="max-w-7xl mx-auto px-10 py-6 flex items-center justify-between">

            <Link to="/">
              <img src={logo} alt="LajikTech Logo" className="h-16 w-auto object-contain" />
            </Link>

            <ul className="hidden md:flex items-center gap-10 text-[17px]">
              {navLinks.map(({ label, path }) => (
                <li key={label}>
                  <Link
                    to={path}
                    className={`no-underline hover:text-purple-300 transition ${
                      location.pathname === path ? "text-purple-300 font-medium" : "text-white"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <Link to="/contact">
                <button className="hidden md:block border-2 border-purple-500 text-white px-10 py-3 rounded-xl text-[16px] font-semibold hover:bg-purple-500 hover:text-white transition">
                  Get Started
                </button>
              </Link>
              <button
                className="md:hidden text-2xl text-white"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                ☰
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="md:hidden px-8 py-5 flex flex-col gap-4 bg-black/30 backdrop-blur-sm">
              {navLinks.map(({ label, path }) => (
                <Link
                  key={label}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base no-underline hover:text-purple-300 transition ${
                    location.pathname === path ? "text-purple-300 font-medium" : "text-white"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                <button className="border-2 border-white text-white px-8 py-3 rounded-xl text-base font-semibold w-fit hover:bg-white hover:text-purple-700 transition">
                  Get Started
                </button>
              </Link>
            </div>
          )}
        </nav>

        {/* Title */}
        <div className="relative z-10 flex-1 flex items-center justify-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Our Volunteer & Internship Program!
          </h1>
        </div>

      </section>

      {/* ══ SORRY / CLOSED ══ */}
      <section className="flex flex-col items-center justify-center text-center py-36 px-6">
        <h2 className="text-6xl font-extrabold text-[#1a0f1f] mb-6">
          Sorry!
        </h2>
        <p className="text-gray-500 text-lg">
          Applications are closed.
        </p>
      </section>

    </div>
  );
}