import React from "react";
import Hero from "../components/Hero";
import Team from "../components/team";
import CTA from "../components/CTA";
import About1 from "../assets/about1.jpeg";
import About2 from "../assets/about2.jpeg";


// Sections kept inline (About, Stats, Journey) — not yet componentized
const statsBg = "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1600";

export default function About() {
    return (
        <div className="min-h-screen bg-[#e9e3ec] font-sans ">
            <Hero
                background="#e9e3ec"
                title="Empowering Innovation"
                subtitle="Discover How LajikTech is Transforming Africa with Tailored Tech Solutions for Next-Generation Businesses"
                darkText={true}
            />
            

            {/* ══ ABOUT ══ */}
            <section className="max-w-7xl mx-auto px-10 py-24 bg-white">
                <div className="grid md:grid-cols-3 gap-4 items-start">
                    <div className="flex justify-center mt-0">
                        <img src={About1} alt="scrabble"
                            className="w-[280px] h-[460px] object-cover rounded-full" />
                    </div>
                    <div className="flex justify-center mt-32">
                        <img src={About2} alt="workspace"
                            className="w-[280px] h-[460px] object-cover rounded-full" />
                    </div>
                    <div className="mt-8 pl-4">
                        <h2 className="text-4xl font-bold text-[#1a0f1f] mb-4">About LajikTech</h2>
                        <div className="w-14 h-[3px] bg-purple-500 mb-8" />
                        <p className="text-gray-700 leading-relaxed mb-6">
                            At LajikTech, we've made significant strides in enhancing our clients' businesses
                            by developing robust e-commerce platforms and applications. Our innovative tech
                            solutions have empowered companies to thrive in the digital landscape and reach
                            broader audiences across Africa.
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                            Our clients have experienced increased online traction and sales after partnering
                            with LajikTech, showcasing our commitment to delivering exceptional tech solutions
                            across various industries.
                        </p>
                    </div>
                </div>
            </section>

            {/* ══ STATS BANNER ══ */}
            <section className="mx-10 my-16 rounded-3xl overflow-hidden relative bg-white">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${statsBg}')` }} />
                <div className="absolute inset-0 bg-purple-900/70" />
                <div className="relative z-10 flex items-center justify-center py-24 px-10">
                    <div className="grid grid-cols-3 w-full max-w-3xl">
                        <div className="flex flex-col items-center text-center">
                            <span className="text-white text-6xl font-bold mb-3">3+</span>
                            <span className="text-gray-200 text-lg tracking-wide">Years of Experience</span>
                        </div>
                        <div className="flex flex-col items-center text-center border-l border-r border-white/30">
                            <span className="text-white text-6xl font-bold mb-3">10+</span>
                            <span className="text-gray-200 text-lg tracking-wide">Happy Customers</span>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <span className="text-white text-6xl font-bold mb-3">90%</span>
                            <span className="text-gray-200 text-lg tracking-wide">Customer Satisfaction</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══ JOURNEY ══ */}
            <section className="max-w-7xl mx-auto px-10 py-28 bg-white">
                <div className="grid md:grid-cols-2 gap-20">
                    <div>
                        <div className="w-16 h-[3px] bg-purple-500 mb-8" />
                        <h2 className="text-5xl font-bold text-[#1a0f1f] leading-tight">
                            The Journey of <br /> LajikTech
                        </h2>
                    </div>
                    <div>
                        <p className="text-gray-700 leading-relaxed mb-14">
                            Founded with a vision to drive technological advancement in Africa, LajikTech has rapidly
                            evolved from a start-up to a renowned agency, serving clients across Rwanda and Sudan.
                        </p>
                        <div className="grid md:grid-cols-2 gap-14">
                            {[
                                { year: "2023", text: "LajikTech was established, with a mission to provide scalable tech solutions that enhance business growth across Africa." },
                                { year: "2024", text: "Marked our first year servicing clients, achieving successful project completions, which solidified our reputation." },
                                { year: "2025", text: "LajikTech expanded its team, hiring additional skilled coders, enhancing our capacity to deliver diverse tech projects." },
                                { year: "2026", text: "We plan to secure partnerships with several notable companies, establishing ourselves as a trusted provider in Africa." },
                            ].map(({ year, text }) => (
                                <div key={year}>
                                    <h3 className="text-2xl font-bold mb-2">Year {year}</h3>
                                    <div className="w-12 h-[3px] bg-purple-500 mb-4" />
                                    <p className="text-gray-700">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Team />
            <CTA />
           

        </div>
    );
}
