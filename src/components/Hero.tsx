import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

interface HeroProps {
  background?: string;
  backgroundImage?: string;
  title: React.ReactNode;
  subtitle: string;
  eyebrow?: string;
  showButton?: boolean;
  buttonText?: string;
  buttonLink?: string;
  darkText?: boolean;
}

export default function Hero({
  background = "#e9e3ec",
  backgroundImage,
  title,
  subtitle,
  eyebrow,
  showButton = false,
  buttonText = "Get Started",
  buttonLink = "/contact",
  darkText = false,
}: HeroProps) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundColor: background,
        ...(backgroundImage && {
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }),
      }}
    >
      {/* Dark overlay when image is used */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-black/50" />
      )}

      {/* Navbar lives inside the hero, sharing the background */}
      <div className="relative z-20">
        <Navbar />
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center py-28 px-6">

        {eyebrow ? (
          <p className={`text-xs font-semibold tracking-[4px] uppercase mb-6 ${darkText ? "text-gray-500" : "text-gray-300"}`}>
            {eyebrow}
          </p>
        ) : (
          <div className="w-16 h-[3px] bg-purple-500 mx-auto mb-8" />
        )}

        <h1 className={`text-6xl font-bold mb-6 ${darkText ? "text-[#1a0f1f]" : "text-white"}`}>
          {title}
        </h1>

        <p className={`max-w-2xl mx-auto text-lg leading-relaxed ${darkText ? "text-gray-600" : "text-gray-200"}`}>
          {subtitle}
        </p>

        {showButton && (
          <Link
            to={buttonLink}
            className="mt-10 inline-flex items-center gap-3 bg-[#1e4d8c] hover:bg-[#1a4278]
                       text-white text-base font-semibold px-10 py-4 rounded-xl
                       transition-all duration-200 shadow-lg hover:-translate-y-0.5 no-underline"
          >
            {buttonText} <span className="text-lg">→</span>
          </Link>
        )}
      </div>
    </section>
  );
}