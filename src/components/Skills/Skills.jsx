import React from 'react'
import { SkillsInfo } from '../../constants'
import Tilt from "react-parallax-tilt";

const Skills = () => {
  return (
    <section
      id='Skills'
      className='py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative'>
       {/* Gradient Image */}
       <img
         className="absolute top-0 right-0 opacity-60 -z-10"
         src="/gradient.png"
         alt="Gradient-img"
      />
       {/* Blur Effect */}
       <div
          className="h-0 w-[40rem] absolute top-[20%] right-[25%] shadow-[0_0_900px_20px_#e99b63] ">
       </div>

      {/* Section Title */}
      <div className='text-center mb-8'>
        <h2 className='text-3xl sm:text-4xl font-bold text-white'>SKILLS</h2>
        <div className='w-24 h-1 bg-[#e99b63] mx-auto mt-2'></div>
        <p className='text-gray-400 mt-4 text-lg font-semibold'>
          A collection of my technical skills and expertise developed through diverse projects and hands-on experience
        </p>
      </div>

      {/* Skills Categories */}
      <div className="flex flex-wrap gap-1 lg:gap-5 py-10 justify-between">
        {SkillsInfo.map((category) => (
          <div
            key={category.title}
            className="bg-gray-900 backdrop-blur-md px-6 sm:px-10 py-8 sm:py-6 mb-10 w-full sm:w-[48%] rounded-2xl border border-[#e99b63]
              shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
          >
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#e99b63] mb-4 text-center">
              {category.title}
            </h3>

            {/* Skill Items */}
            <Tilt
              tiltMaxAngleX={20}
              tiltMaxAngleY={20}
              perspective={1000}
              scale={1.05}
              transitionSpeed={1000}
              gyroscope={true}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
                {category.skills.map((skill) => (
                  <div
                  key={skill.name}
                  className="flex items-center justify-center space-x-2 bg-transparent border-2 border-gray-700 rounded-3xl px-3 sm:px-4 py-2 min-w-[90px] sm:min-w-[110px] max-w-[150px] sm:max-w-[170px] h-10 sm:h-12"
                >
                  {skill.logo ? (
                    <>
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        className="w-5 h-5 sm:w-6 sm:h-6 shrink-0"
                      />
                      <span
                        className="text-gray-300 text-[clamp(0.6rem,1.5vw,0.875rem)] leading-tight text-center"
                      >
                        {skill.name}
                      </span>
                    </>
                  ) : (
                    <span
                      className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-[clamp(0.6rem,1.5vw,0.875rem)] leading-tight text-center"
                    >
                      {skill.name}
                    </span>
                  )}
                </div>
                
                ))}
              </div>
            </Tilt>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
