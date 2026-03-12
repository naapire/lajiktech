import React from "react";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="mx-10 my-16 rounded-3xl overflow-hidden relative bg-white shadow-lg">

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1606836559739-7b1d9fbf8a6e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJ1c2luZXNzJTIwbWVldGluZ3xlbnwwfHwwfHx8MA%3D%3D')" }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center py-36 px-6">
        <div className="w-16 h-[3px] bg-purple-500 mx-auto mb-8" />
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Ready to Elevate Your Business?
        </h2>
        <p className="text-lg text-gray-200 max-w-xl mb-10 leading-relaxed">
          Contact us today to discuss how we can bring your tech vision to life.
        </p>
        <Link
          to="/contact"
          className="bg-[#1e4d8c] hover:bg-[#1a4278] text-white text-lg font-semibold px-14 py-4 rounded-xl transition-all duration-200 shadow-lg hover:-translate-y-0.5 no-underline"
        >
          Get Started
        </Link>
      </div>

    </section>
  );
}