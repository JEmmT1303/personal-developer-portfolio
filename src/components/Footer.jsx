function Footer({ darkMode }) {
  return (
    <footer
      className={`py-6 text-center ${
        darkMode
          ? 'bg-slate-900 text-slate-400'
          : 'bg-white text-slate-600'
      }`}
    >

      <p>
        © 2026 Emman WEBPROG midterm. 
      </p>

      <p className="text-sm mt-2">
        Built with React and Tailwind CSS.
      </p>

    </footer>
  );
}

export default Footer;