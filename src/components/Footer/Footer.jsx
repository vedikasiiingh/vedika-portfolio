import React from 'react'
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
    // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw] bg-skills-gradient">
    <div className="container mx-auto text-center">
      {/* Name / Logo */}
      <h2 className="text-xl font-semibold text-[#e99b63]">Vedika Singh</h2>

      {/* Navigation Links - Responsive */}
      <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
        {[
          { name: "About", id: "About" },
          { name: "Skills", id: "Skills" },
          { name: "Projects", id: "Projects" },
          { name: "Experiences", id: "Experience" },
          { name: "Education", id: "Education" },
        ].map((item, index) => (
          <button
            key={index}
            onClick={() => handleScroll(item.id)}
            className="hover:text-[#e99b63] text-sm sm:text-base my-1"
          >
            {item.name}
          </button>
        ))}
      </nav>

      {/* Social Media Icons - Responsive */}
      <div className="flex flex-wrap justify-center space-x-4 mt-6">
        {[
          { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/vedika-singh-a6947b217/" },
          { icon: <FaGithub />, link: "https://github.com/vedikasiiingh" },
          
        ].map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl hover:text-[#e99b63] transition-transform transform hover:scale-110"
          >
            {item.icon}
          </a>
        ))}
      </div>

      {/* Copyright Text */}
      <p className="text-sm text-gray-400 mt-6">
        © 2025 Vedika Singh. All rights reserved.
      </p>
    </div>
  </footer>
  )
}

export default Footer
