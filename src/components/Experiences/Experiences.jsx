import React from "react";
import { ExperiencesData } from "../../constants.js";

const Experiences = () => {
  return (
    <section
      id="Experience"
      className="py-24 pb-24 px-[12vw] lq:px-[20vw] font-sans relative bg-skills-gradient"
    >
      {/* Gradient Image */}
      <img
        className="absolute top-0 right-0 opacity-60 -z-10"
        src="/gradient.png"
        alt="Gradient-img"
      />

      {/* Blur Effect */}
      <div className="h-0 w-[40rem] absolute top-[10%] right-[25%] shadow-[0_0_900px_20px_#e99b63]"></div>

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-[#e99b63] mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-[#e99b63] h-full"></div>

        {/* Experience Entries */}
        {ExperiencesData?.map((experience, index) => (
          <div
          key={experience.id}
          className={`flex flex-col sm:flex-row items-center mb-16 ${
            index % 2 === 0 ? 'sm:justify-end' : 'sm:justify-start'
          }`}
        >
            {/* Content Section */}
            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ml-8 transform transition-transform duration-300 hover:scale-105 ${
                index % 2 === 0 ?  'sm:ml-0 sm:mr-44': 'sm:ml-44 sm:mr-0'
              }`}
            >
              {/* Flex container for image and text */}
              <div className="flex items-center space-x-6">
                {/* Company Logo/Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-md overflow-hidden flex-shrink-0">
                  <img
                    src={experience.img || "/fallback.png"}
                    alt={experience.company || "Company"}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Role, Company Name, and Date */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#e99b63]">
                      {experience.role || "Role not available"}
                    </h3>
                    <h4 className="text-md sm:text-sm text-[#e99b63]">
                      {experience.company || "Company not available"}
                    </h4>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    {experience.date || "Date not available"}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-gray-400">
                {experience.desc || "Description not available"}
              </p>

              <div className="mt-4">
                <h5 className="font-medium text-white">Skills:</h5>
                <ul className="flex flex-wrap mt-2">
                  {experience.skills?.map((skill, i) => (
                    <li
                      key={i}
                      className="bg-[#e99b63] text-gray-300 px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experiences;
