function Navbar({ darkMode }) {
  return (
    <nav
      className={`flex justify-between items-center px-8 py-5 transition-colors duration-300 ${
        darkMode
          ? 'bg-slate-900 text-white'
          : 'bg-slate-100 text-slate-900'
      }`}
    >
      <h1 className="text-xl font-bold text-blue-400">
        MyPortfolio
      </h1>

      <div className="flex gap-6">
        <a href="#home" className="hover:text-blue-400 transition">
          Home
        </a>

        <a href="#about" className="hover:text-blue-400 transition">
          About
        </a>

        <a href="#projects" className="hover:text-blue-400 transition">
          Projects
        </a>

        <a href="#contact" className="hover:text-blue-400 transition">
          Contact
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
