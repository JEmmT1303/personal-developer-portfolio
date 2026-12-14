function About({ darkMode }) {
  return (
    <section
      id="about"
      className={`py-20 px-6 ${
        darkMode
          ? 'bg-slate-900 text-white'
          : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-3xl font-bold text-blue-400 mb-6 text-center">
          About Me
        </h2>

        <p className="text-center max-w-2xl mx-auto leading-8">
          I am an aspiring web developer and IT student
          who enjoys learning about programming and
          creating websites. I am continuously improving
          my skills in frontend development and exploring
          new technologies.
        </p>

      </div>
    </section>
  );
}

export default About;
