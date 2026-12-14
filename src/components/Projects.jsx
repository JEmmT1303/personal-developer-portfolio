import ProjectCard from './ProjectCard.jsx';
import { useState } from 'react';

function Projects({ darkMode }) {

  const [selectedCategory, setSelectedCategory] = useState("All");

  const projects = [
    {
      id: 1,
      title: "Fish Store Website",
      description: "A website showcasing different fish products using HTML, CSS, and Bootstrap.",
      technologies: ["HTML", "CSS", "Bootstrap"],
      category: "Web Design"
    },
    {
      id: 2,
      title: "Tagaytay Travel Blog",
      description: "A travel blog featuring my motorcycle trip to Tagaytay.",
      technologies: ["HTML", "CSS"],
      category: "Web Design"
    },
    {
      id: 3,
      title: "Mini Expense Tracker",
      description: "A simple application for recording and managing daily expenses.",
      technologies: ["HTML", "CSS", "JavaScript"],
      category: "JavaScript"
    }
  ];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className={`py-20 px-6 ${
        darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-blue-400 text-center mb-4">
          My Projects
        </h2>

        <p className="text-slate-400 text-center mb-8">
          Here are some of the projects I have worked on.
        </p>

        {/* FILTER BUTTONS */}
        <div className="flex justify-center flex-wrap gap-3 mb-10">

          {["All", "Web Design", "JavaScript"].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-lg transition ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : darkMode
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-slate-200 text-slate-700'
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* PROJECT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              darkMode={darkMode}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;