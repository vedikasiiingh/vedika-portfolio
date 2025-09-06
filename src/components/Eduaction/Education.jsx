import React from 'react';
import { EducationInfo } from '../../constants';

const Education = () => {
  return (
    <section
      id="Education"
      className="py-24 pb-24 px-[12vw] lq:px-[20vw] font-sans relative"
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
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-[#e99b63] mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development. Here are the details of my academic background
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-[#e99b63] h-full"></div>

        {/* Education Entries */}
        {EducationInfo?.map((edu, index) => (
          <div
            key={edu.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'
            }`}
          >
            {/* Content Section */}
            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ml-8 transform transition-transform duration-300 hover:scale-105 ${
                index % 2 === 0 ? 'sm:ml-44 sm:mr-0' : 'sm:ml-0 sm:mr-44'
              }`}
            >
              {/* Flex container for image and text */}
              <div className="flex items-center space-x-6">
                {/* School Logo/Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-md overflow-hidden flex-shrink-0">
                  <img
                    src={edu.img || '/fallback.png'}
                    alt={edu.school || 'School'}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Degree, School Name, and Date */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#e99b63]">
                      {edu.degree || 'Degree not available'}
                    </h3>
                    <h4 className="text-md sm:text-sm text-[#e99b63]">
                      {edu.school || 'School name not available'}
                    </h4>
                  </div>
                  <p className="text-sm text-gray-500 mt-2 font-bold">{edu.date || 'Date not available'}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400 font-bold">{edu.grade || 'Grade not available'}</p>
              <p className="mt-4 text-gray-400">{edu.desc || 'Description not available'}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
