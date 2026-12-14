function ProjectCard({ project, darkMode }) {
  return (
    <div
      className={`p-6 rounded-xl border transition ${
        darkMode
          ? 'bg-slate-800 border-slate-700 hover:border-blue-400'
          : 'bg-slate-100 border-slate-300 hover:border-blue-500'
      }`}
    >

      <h3 className="text-xl font-bold mb-3">
        {project.title}
      </h3>

      <p className={`mb-5 ${
        darkMode ? 'text-slate-400' : 'text-slate-600'
      }`}>
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">

        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm"
          >
            {tech}
          </span>
        ))}

      </div>

      <span className="text-blue-400 text-sm">
        {project.category}
      </span>

    </div>
  );
}

export default ProjectCard;