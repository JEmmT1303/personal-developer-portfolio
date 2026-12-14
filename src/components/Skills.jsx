function Skills({ darkMode }) {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Vue.js",
    "Tailwind CSS",
    "Java",
    "MySQL",
    "GitHub"
  ];

  return (
    <section className={`py-20 px-6 ${
      darkMode ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900'
    }`}>

      <div className="max-w-5xl mx-auto">

        <h2 className="text-3xl font-bold text-blue-400 mb-10 text-center">
          My Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-4">

          {skills.map((skill, index) => (
            <div
              key={index}
              className={`px-6 py-3 rounded-lg border transition ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 hover:border-blue-400'
                  : 'bg-white border-slate-300 hover:border-blue-500'
              }`}
            >
              {skill}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;