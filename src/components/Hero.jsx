function Hero({ darkMode }) {
  return (
    <section
      id="home"
      className={`min-h-screen flex flex-col justify-center items-center text-center px-6 ${
        darkMode
          ? 'bg-slate-950 text-white'
          : 'bg-white text-slate-900'
      }`}
    >

      <h2 className="text-blue-400 text-lg mb-3">
        Hello, I'm
      </h2>

      <h1 className="text-5xl font-bold mb-4">
        Emman
      </h1>

      <h3 className={`text-2xl mb-5 ${
        darkMode ? 'text-slate-300' : 'text-slate-600'
      }`}>
        Aspiring Web Developer
      </h3>

      <p className={`max-w-xl mb-8 ${
        darkMode ? 'text-slate-400' : 'text-slate-600'
      }`}>
        I am a student passionate about web development,
        programming, and creating useful digital experiences.
      </p>

      <a
        href="#projects"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        View My Projects
      </a>

    </section>
  );
}

export default Hero;
