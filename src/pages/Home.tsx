import React from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Team from "../components/team";
import CTA from "../components/CTA";
import Testimonials from "../components/testimonial";
import Image2 from "../assets/image2.jpeg";
import Image1 from "../assets/image1.jpeg";
import Man1 from "../assets/man1.jpeg";
import Man2 from "../assets/man2.jpeg";


const statsBg = Image1;

export default function Home() {
  const reasons = [
  {
    num: "01",
    title: "Innovative Approach",
    desc: "Our team leverages cutting-edge technologies and AI to develop unique solutions that set your business apart in the digital landscape.",
  },
  {
    num: "02",
    title: "Quality Assurance",
    desc: "We prioritize quality in every project, ensuring that your products are not only effective but also reliable and user-friendly.",
  },
  {
    num: "03",
    title: "Local Expertise",
    desc: "Rooted in Africa, we understand the unique challenges and opportunities of the local market, providing tailored solutions for your business growth.",
  },
];
  return (
    <div className="min-h-screen font-sans">

      <Hero
        background="#1e3a52"
        backgroundImage={Image1}
        eyebrow="Innovative Solutions"
        title={<>Innovating for Businesses, <br /> Educating for the Future</>}
        subtitle="Unlock your potential with our advanced e-commerce, mobile, and web solutions tailored to your business needs."
        showButton={true}
        buttonText="Get Started"
        buttonLink="/contact"
      />

      <section>
        <div className="w-28 h-[2px] bg-gray-500 mx-auto m-8" />
      </section>



      {/* ══ OUR SERVICES ══ */}
      <section className="bg-[#f0eaf8] py-24 px-10 mx-10 my-12 rounded-4xl">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold text-[#1a0f1f] text-center mb-4">Our Services</h2>
          <div className="w-16 h-[3px] bg-purple-500 mx-auto mb-16" />

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { num: "01.", title: "E-commerce Platforms", desc: "Custom-built platforms to enhance your online retail experience." },
              { num: "02.", title: "Website Development", desc: "Stunning websites designed to reflect your brand identity." },
              { num: "03.", title: "Mobile Applications", desc: "Mobile apps that engage and retain users effectively." },
            ].map(({ num, title, desc }) => (
              <div key={num}>
                <p className="text-purple-600 font-semibold text-lg mb-3">{num}</p>
                <h3 className="text-2xl font-bold text-[#1a0f1f] mb-3">{title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{desc}</p>
                <Link to="/services" className="text-[#1a0f1f] font-medium underline hover:text-purple-600 transition">
                  Read More
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section>
        <div className="w-28 h-[2px] bg-gray-500 mx-auto m-8" />
      </section>

      <section className="bg-purple-100 py-24 px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* Left — staggered images */}
          <div className="relative flex items-start gap-6">
            <div className="mt-0">
              <img
                src={Man2}
                alt="person with phone"
                className="w-[220px] h-[360px] object-cover rounded-[999px]"
              />
            </div>
            <div className="mt-24">
              <img
                src={Man1}
                alt="person with glasses"
                className="w-[220px] h-[360px] object-cover rounded-[999px]"
              />
            </div>
          </div>

          {/* Right — text */}
          <div>
            <h2 className="text-5xl font-bold text-[#1a0f1f] mb-4">Who We Are</h2>
            <div className="w-14 h-[3px] bg-purple-500 mb-6" />
            <p className="text-xl font-semibold text-[#1a0f1f] mb-4 leading-snug">
              Discover the Passion Behind LajikTech's Success in Tech Solutions.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              LajikTech is dedicated to advancing technology in Africa through innovative
              e-commerce platforms, mobile apps, and branding services, driven by a
              talented team of young coders.
            </p>
            <Link to="/about">
              <button className="bg-[#1e4d8c] hover:bg-[#1a4278] text-white text-base font-semibold
                     px-10 py-4 rounded-xl transition-all duration-200 shadow-md hover:-translate-y-0.5">
                Read More
              </button>
            </Link>
          </div>

        </div>
      </section>

      <section>
        <div className="w-28 h-[2px] bg-gray-500 mx-auto m-8" />
      </section>

      {/* ══ MINI CTA BANNER ══ */}
      <section className="mx-6 my-10 rounded-3xl overflow-hidden relative">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${Image2})` }}
        />
        <div className="absolute inset-0 bg-indigo-900/70" />
        <div className="relative z-10 flex items-center justify-between px-16 py-20">
          <div>
            <div className="w-10 h-[3px] bg-purple-400 mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-lg">
              Transform Your Digital Experience Today!
            </h2>
          </div>
          <button className="bg-[#1e4d8c] hover:bg-[#1a4278] text-white text-lg font-semibold
                             px-12 py-4 rounded-xl transition-all duration-200 shadow-lg
                             hover:-translate-y-0.5 whitespace-nowrap">
            Get Started
          </button>
        </div>
      </section>

      
  

       <section className="max-w-7xl mx-auto px-10 py-24">

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-[#1a0f1f] mb-6">Why Choose Us?</h2>
        <div className="w-16 h-[3px] bg-purple-500 mx-auto" />
      </div>

      {/* Rows */}
      <div className="flex flex-col">
        {reasons.map(({ num, title, desc }) => (
          <div
            key={num}
            className="grid grid-cols-[80px_1fr_1fr] items-center gap-8 py-10 border-b border-gray-200 last:border-b-0"
          >
            <span className="text-2xl font-bold text-[#1a0f1f]">{num}</span>
            <h3 className="text-2xl font-bold text-[#1a0f1f]">{title}</h3>
            <p className="text-gray-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

    </section>

      
      <Testimonials />
      <Team />
      <CTA />

    </div>
  );
}