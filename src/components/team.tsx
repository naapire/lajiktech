import React from "react";
import Team1 from "../assets/team1.jpeg";
import Team2 from "../assets/team2.jpeg";
import Team3 from "../assets/team3.jpeg";
import Team4 from "../assets/team4.jpg";

const team = [
  { name: "Dengtiel Jr",        role: "Owner",                   image: Team1 },
  { name: "Ariik Mathiang A.",  role: "Chief Operating Officer", image: Team2 },
  { name: "Jongkuch Chol A.",   role: "Chief Marketing Officer", image: Team3 },
  { name: "Sammy N.",           role: "Tech Lead",               image: Team4 },
];

export default function Team() {
  return (
    <section className="max-w-7xl mx-auto px-10 py-28 text-center bg-white">

      <h2 className="text-5xl font-bold text-[#1a0f1f]">Meet Our Team</h2>
      <div className="w-16 h-[3px] bg-purple-500 mx-auto mt-6 mb-20" />

      <div className="grid md:grid-cols-4 gap-14">
        {team.map((member, index) => (
          <div key={index}>
            <div className="flex justify-center mb-6">
              <img
                src={member.image}
                alt={member.name}
                className="w-44 h-44 object-cover rounded-full"
              />
            </div>
            <h3 className="text-xl font-semibold text-[#1a0f1f]">{member.name}</h3>
            <p className="text-gray-600 mt-2">{member.role}</p>
          </div>
        ))}
      </div>

    </section>
  );
}