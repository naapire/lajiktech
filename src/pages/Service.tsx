import React from "react";
import Hero from "../components/Hero";
import CTA from "../components/CTA";


const services = [
  {
    num: "01.",
    title: "E-commerce Platforms",
    desc: "We design and develop tailored e-commerce platforms that are user-friendly and optimized for conversions. Our solutions integrate the latest technologies, ensuring your business stands out in the competitive online marketplace.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800",
  },
  {
    num: "02.",
    title: "Website Development",
    desc: "Our team creates responsive and visually appealing websites that resonate with your target audience. We focus on user experience and functionality, ensuring your website effectively converts visitors into customers.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
  },
  {
    num: "03.",
    title: "Mobile Applications",
    desc: "Developing cross-platform mobile applications tailored to your business needs, we ensure high performance and user engagement. Our apps are built utilizing the latest technologies, providing seamless experiences on any device.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
  },
  {
    num: "04.",
    title: "Branding& Logo Design",
    desc: "Our branding and logo design services help establish a unique identity for your business. We create memorable logos and cohesive brand strategies that resonate with your audience and foster brand loyalty.",
    image: "https://images.unsplash.com/photo-1629747490241-624f07d70e1e?w=800",
  },
];

const steps = [
  {
    num: "01",
    title: "Consultation",
    desc: "We start by understanding your business needs through detailed consultations to craft tailored solutions that meet your goals.",
  },
  {
    num: "02",
    title: "Design& Development",
    desc: "Our talented team designs and develops your project, focusing on functionality and aesthetics to ensure the best user experience.",
  },
  {
    num: "03",
    title: "Launch& Support",
    desc: "Post-launch, we provide ongoing support and optimization to ensure your product stays relevant and continues to meet your business needs.",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen font-sans bg-white">

      {/* ══ HERO ══ */}
      <Hero
        background="#f0eaf8"
        title="Innovative Solutions"
        subtitle="Empowering Your Business Through Technology"
        darkText={true}
      />

     <section className="max-w-7xl mx-auto px-10 py-20">
  <div className="grid md:grid-cols-2 gap-8 items-start">
    
    {/* LEFT COLUMN — odd cards */}
    <div className="flex flex-col gap-8">
      {services.filter((_, i) => i % 2 === 0).map(({ num, title, desc, image }) => (
        <div key={num} className="bg-[#f0eaf8] rounded-3xl overflow-hidden p-6 flex flex-col gap-6">
          <div className="rounded-2xl overflow-hidden h-[320px]">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="px-2 pb-4">
            <p className="text-purple-600 font-semibold text-lg mb-2">{num}</p>
            <h3 className="text-3xl font-bold text-[#1a0f1f] mb-3">{title}</h3>
            <div className="w-12 h-[3px] bg-purple-500 mb-4" />
            <p className="text-gray-600 leading-relaxed">{desc}</p>
          </div>
        </div>
      ))}
    </div>

    {/* RIGHT COLUMN — even cards, pushed down */}
    <div className="flex flex-col gap-8 mt-24">
      {services.filter((_, i) => i % 2 !== 0).map(({ num, title, desc, image }) => (
        <div key={num} className="bg-[#f0eaf8] rounded-3xl overflow-hidden p-6 flex flex-col gap-6">
          <div className="rounded-2xl overflow-hidden h-[320px]">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="px-2 pb-4">
            <p className="text-purple-600 font-semibold text-lg mb-2">{num}</p>
            <h3 className="text-3xl font-bold text-[#1a0f1f] mb-3">{title}</h3>
            <div className="w-12 h-[3px] bg-purple-500 mb-4" />
            <p className="text-gray-600 leading-relaxed">{desc}</p>
          </div>
        </div>
      ))}
    </div>

  </div>
</section>

      {/* ══ HOW WE DELIVER SUCCESS ══ */}
      <section className="max-w-7xl mx-auto px-10 py-20">

        <h2 className="text-4xl font-bold text-[#1a0f1f] mb-4">
          How We Deliver Success
        </h2>
        <div className="w-16 h-[3px] bg-purple-500 mb-16" />

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map(({ num, title, desc }) => (
            <div key={num}>
              <p className="text-purple-600 font-semibold text-lg mb-4">{num}</p>
              <h3 className="text-2xl font-bold text-[#1a0f1f] mb-4">{title}</h3>
              <p className="text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

      </section>

      <CTA />

    </div>
  );
}