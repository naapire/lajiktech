import { useState, useEffect } from "react";
import Team1 from "../assets/team1.jpeg";

const testimonials = [
  {
    quote:
      "LajikTech transformed our online presence with an exceptional website. Their support was invaluable throughout the whole process.",
    name: "Dengtiel Jr",
    role: "CEO",
    avatar: Team1,
  },
  {
    quote:
      "Working with LajikTech was a game-changer for our e-commerce strategy. Their expertise and responsiveness are commendable.",
    name: "Sammy",
    role: "Software Engineer",
    avatar: "https://randomuser.me/api/portraits/lego/1.jpg",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current]);

  function goTo(index: number) {
    if (animating || index === current) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 400);
  }

  const { quote, name, role, avatar } = testimonials[current];

  return (
    <section className="mx-10 my-16">
      <div
        className="bg-[#ede0f7] rounded-3xl px-16 py-20 relative overflow-hidden"
        style={{ minHeight: "340px" }}
      >
        {/* Sliding content */}
        <div
          className="transition-all duration-400"
          style={{
            opacity: animating ? 0 : 1,
            transform: animating ? "translateX(40px)" : "translateX(0)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          {/* Quote mark */}
          <span className="text-6xl text-[#1a0f1f] font-serif leading-none block mb-6">"</span>

          {/* Quote text */}
          <p className="text-2xl md:text-3xl font-semibold text-[#1a0f1f] leading-snug max-w-3xl mb-10">
            {quote}
          </p>

          {/* Avatar + Name */}
          <div className="flex items-center gap-4">
            <img
              src={avatar}
              alt={name}
              className="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <p className="font-bold text-[#1a0f1f] text-lg">{name}</p>
              <p className="text-gray-500 text-sm">{role}</p>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === current ? "bg-purple-600 w-6" : "bg-purple-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}