import React from "react";
import Typewriter from "typewriter-effect";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/Profile.jpg"

const About = () => {
  return (
    <section
      id="About"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Vedika Singh
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#e99b63] leading-tight">
            <span className="text-white">I am a </span>
            <Typewriter
              options={{
                strings: ["Frontend Developer", "UI/UX Designer", "Coder"],
                autoStart: true,
                loop: true,
              }}
            />
          </h3>
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            I’m a CSE (AIML) student passionate about building web applications
            that blend clean design with smart functionality. I enjoy turning
            ideas into intuitive, user-friendly digital experiences.
          </p>
          <a
            href="https://drive.google.com/file/d/1an1nq2hW2PeAtyPQKc2d8iW658Th-Fjz/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #e99b63, #e99b63)",
              boxShadow:
                "0 0 2px #e99b63, 0 0 2px #e99b63, 0 0 40px #e99b63",
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right Side */}
       
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-40 h-40 sm:w-56 sm:h-56 md:w-80 md:h-80
               border-4 border-[#e99b63] rounded-full overflow-hidden"
               tiltMaxAngleX={20}
               tiltMaxAngleY={20}
               perspective={1000}
               scale={1.05}
               transitionSpeed={1000}
               gyroscope={true}
          >
          <img
           src={profileImage}
             alt="Vedika Singh"
            className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
         </Tilt>
</div>
         
      </div>
    </section>
  );
};

export default About;
