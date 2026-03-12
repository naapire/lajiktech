import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

const navLinks = [
  { label: "Home", path: "/home" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "Volunteer", path: "/volunteer" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const location = useLocation();

  const isHome = location.pathname === "/home" || location.pathname === "/home";
  const linkColor = isHome ? "text-white" : "text-gray-800";
  const activeLinkColor = "text-purple-500";
  const hamburgerColor = isHome ? "text-white" : "text-gray-800";

  return (
    <nav className="w-full ">
      <div className="max-w-7xl mx-auto px-10 py-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <img
            src={logo}
            alt="LajikTech Logo"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-10 text-[17px]">
          {navLinks.map(({ label, path }) => (
            <li key={label}>
              <Link
                to={path}
                className={`no-underline hover:text-purple-500 transition ${
                  location.pathname === path
                    ? activeLinkColor + " font-medium"
                    : linkColor
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <Link to="/contact">
            <button className="hidden md:block border-2 border-purple-500 text-purple-600 px-10 py-3 rounded-xl text-[16px] font-semibold hover:bg-purple-500 hover:text-white transition">
              Get Started
            </button>
          </Link>
          <button
            className={`md:hidden text-2xl ${hamburgerColor}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={`md:hidden px-8 py-5 flex flex-col gap-4 ${isHome ? "bg-black/30 backdrop-blur-sm" : "bg-white border-t border-gray-100"}`}>
          {navLinks.map(({ label, path }) => (
            <Link
              key={label}
              to={path}
              onClick={() => setMenuOpen(false)}
              className={`text-base no-underline hover:text-purple-500 transition ${
                location.pathname === path
                  ? activeLinkColor + " font-medium"
                  : linkColor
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
  );
}