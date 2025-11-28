// app/components/Aboutus.jsx (example path)
"use client";

import React, { useRef } from "react";
import { Element } from "react-scroll";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const teamMembers = [
  {
    name: "M Adithya Rao",
    image: "/aditya.jpg", 
    github: "https://github.com/Aditya-rao-1/", 
    linkedin: "https://www.linkedin.com/in/aditya-rao-7044a3317/", 
  },
  {
    name: "Mohammad Luqman",
    image: "/luqman.jpeg",
    github: "https://github.com/luqman7f",
    linkedin: "https://www.linkedin.com/in/luqmanmohammed/",
  },
  {
    name: "Mohammad Zaheed",
    image: "/zaheed.jpeg",
    github: "https://github.com/MohammedZaheed",
    linkedin: "https://www.linkedin.com/in/mohammed-zaheed-5404b0249/",
  },
  {
    name: "Shabarish",
    image: "/shabarish.jpeg",
    github: "https://github.com/shab-eng",
    linkedin: "https://www.linkedin.com/in/shabarish-shetty-46b17a242/",
  },
];

const Aboutus = () => {
  return (
    <section className="relative text-white py-24 bg-gradient-to-tr from-black via-[#060300] to-amber-950/90">
      <Element name="About Us" className="relative">
        <div className="max-w-6xl mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-400/80">
              About Us
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold">
              Meet the <span className="text-[#d4765a]">Team</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-amber-100/80 max-w-2xl mx-auto">
              We are a group of passionate developers from the{" "}
              <span className="font-semibold">ISE branch, NMAMIT College</span>,
              building cool stuff and learning together.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {teamMembers.map((member, index) => (
              <MemberCard key={index} member={member} />
            ))}
          </div>
        </div>
      </Element>
    </section>
  );
};

const MemberCard = ({ member }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const leftX = mouseX - bounds.left;
    const topY = mouseY - bounds.top;

    const center = {
      x: leftX - bounds.width / 2,
      y: topY - bounds.height / 2,
    };

    const distance = Math.sqrt(center.x ** 2 + center.y ** 2);

    cardRef.current.style.transform = `
      scale3d(1.05, 1.05, 1.05)
      translate(${center.x / 14}px, ${center.y / 14}px)
      rotate3d(${center.y / 120}, ${-center.x / 120}, 0, ${Math.log(distance + 1) * 2}deg)
    `;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "scale3d(1,1,1)";
  };

  return (
    <div
      ref={cardRef}
      className="relative w-[260px] h-[340px] backdrop-blur-[170px]  border border-amber-500/20 text-white p-6 rounded-2xl shadow-lg transition-transform duration-300 ease-out hover:shadow-2xl flex flex-col items-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Circular Image */}
      <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-amber-400 shadow-md">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name & Role */}
      <h3 className="mt-4 text-lg font-semibold text-amber-100">
        {member.name}
      </h3>
      <p className="text-xs text-amber-200/80 mt-1">{member.role}</p>

      {/* Common Line */}
      <p className="mt-3 text-xs text-amber-100/70 text-center">
        Department of Information Science & Engineering, NMAMIT.
      </p>

      {/* Icons */}
      <div className="flex items-center justify-center gap-6 mt-5">
        <a href={member.github} target="_blank" rel="noopener noreferrer">
          <FaGithub className="text-2xl hover:text-amber-300 transition" />
        </a>
        <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
          <FaLinkedin className="text-2xl hover:text-amber-300 transition" />
        </a>
      </div>
    </div>
  );
};

export default Aboutus;
