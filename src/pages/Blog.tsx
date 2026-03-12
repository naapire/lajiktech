import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import CTA from "../components/CTA";
import logo from "../assets/logo.png";
import Blog1 from "../assets/blog1.jpg";
import Blog2 from "../assets/blog2.jpg";
import Blog3 from "../assets/blog3.png";

const navLinks = [
  { label: "Home", path: "/home" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "Volunteer", path: "/volunteer" },
  { label: "Contact", path: "/contact" },
];

const posts = [
  {
    title: "Introducing ALL — The African Learning Link",
    date: "June 16, 2025",
    excerpt:
      "Big news from LajikTech: We are currently developing an ambitious new platform called ALL – African Learning Link. ALL is [...]",
    image: Blog1,
    link: "#",
  },
  {
    title:
      "Join the Movement — LajikTech Opens Volunteer & Internship Opportunities",
    date: "June 16, 2025",
    excerpt:
      "We're building more than platforms—we're building a community of creators. LajikTech has officially opened up its Volunteer & Internship Program,",
    image: Blog2,
    link: "#",
  },
  {
    title: "Empowering Impact — Our Work with RaiseThem Foundation",
    date: "June 16, 2025",
    excerpt:
      "At LajikTech, we're passionate about using technology to amplify meaningful causes. One of our proudest moments so far has been",
    image: Blog3,
    link: "#",
  },
];

export default function Blog() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen font-sans bg-white">

      {/* HERO */}
      <section className="bg-[#f0eaf8] flex flex-col">

        {/* Navbar */}
        <nav className="w-full">
          <div className="max-w-7xl mx-auto px-10 py-6 flex items-center justify-between">
            <Link to="/">
              <img
                src={logo}
                alt="LajikTech Logo"
                className="h-16 w-auto object-contain"
              />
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

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden px-8 py-5 flex flex-col gap-4 bg-white border-t border-gray-100">
              {navLinks.map(({ label, path }) => (
                <Link
                  key={label}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base no-underline hover:text-purple-500 transition ${
                    location.pathname === path
                      ? "text-purple-500 font-medium"
                      : "text-gray-800"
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
        <div className="px-16 py-28">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1a0f1f] max-w-5xl leading-tight">
            Explore the Latest in Tech Innovations
          </h1>
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="max-w-7xl mx-auto px-10 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow duration-200"
            >
              <div className="h-[240px] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-[#1a0f1f] mb-3 leading-snug">
                  {post.title}
                </h3>

                <p className="text-purple-600 text-sm font-medium mb-3">
                  {post.date}
                </p>

                <p className="text-gray-600 leading-relaxed text-sm flex-1 mb-6">
                  {post.excerpt}
                </p>

                <a
                  href={post.link}
                  className="text-purple-600 font-semibold text-sm hover:text-purple-800 transition-colors duration-200"
                >
                  Read Post »
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTA />
    </div>
  );
}