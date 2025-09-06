import React, { useState } from 'react';
import { ProjectsInfo } from '../../constants';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="Projects"
      className="py-24 pb-24 px-[12vw] lq:px-[20vw] font-sans relative"
    >
      {/* Gradient Image */}
      <img
        className="absolute top-0 right-0 opacity-60 -z-10"
        src="/gradient.png"
        alt="Gradient-img"
      />

      {/* Blur Effect */}
      <div className="h-0 w-[40rem] absolute top-[20%] right-[25%] shadow-[0_0_900px_20px_#e99b63]"></div>

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-[#e99b63] mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {ProjectsInfo?.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="border border-[#e99e63] bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-[0_0_25px_rgba(233,155,99,0.5)] hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="p-4">
              <img
                src={project.image || '/fallback.png'}
                alt={project.title || 'Project'}
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-[#e99b63] mb-2">
                {project.title || 'Untitled Project'}
              </h3>
              <p className="text-gray-500 mb-4 pt-4 line-clamp-3">
                {project.description || 'No description available.'}
              </p>
              <div className="mb-4">
                {project.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#e99b63]/20 text-xs font-semibold text-[#e99b63] rounded-full px-2 py-1 mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
          <div className="bg-gray-900 rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative">
            <div className="flex justify-end p-4">
              <button
                onClick={handleCloseModal}
                className="text-white text-3xl font-bold hover:text-[#e99b63]"
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col">
              <div className="w-full flex justify-center bg-gray-900 px-4">
                <img
                  src={selectedProject.image || '/fallback.png'}
                  alt={selectedProject.title || 'Project'}
                  className="lg:w-full w-[95%] object-contain rounded-xl shadow-2xl"
                />
              </div>
              <div className="lg:p-8 p-6">
                <h3 className="lg:text-3xl font-bold text-[#e99b63] mb-4 text-md">
                  {selectedProject.title || 'Untitled Project'}
                </h3>
                <p className="text-gray-400 mb-6 lg:text-base text-xs">
                  {selectedProject.description || 'No description available.'}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[#e99b63]/20 text-xs font-semibold text-[#e99b63] rounded-full px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={selectedProject.github || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-[#e99b63]/20 hover:bg-[#e99b63]/40 text-[#e99b63] lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
