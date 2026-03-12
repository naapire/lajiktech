import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "Volunteer", path: "/volunteer" },
  { label: "Contact", path: "/contact" },
];

export default function Footer() {
  const location = useLocation();

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-10 py-8 flex items-center justify-between flex-wrap gap-4">

        {/* Footer Nav */}
        <ul className="flex items-center gap-8 flex-wrap">
          {navLinks.map(({ label, path }) => (
            <li key={label}>
              <Link
                to={path}
                className={`text-[15px] no-underline transition hover:text-purple-600 ${
                  location.pathname === path ? "text-purple-600 font-medium" : "text-gray-700"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">Copyright © 2026 LajikTech</p>

        {/* Scroll to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="bg-purple-600 hover:bg-purple-700 text-white w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all duration-200"
        >
          ↑
        </button>

      </div>
    </footer>
  );
}