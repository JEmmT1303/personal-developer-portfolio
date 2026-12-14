function Contact({ darkMode }) {
  return (
    <section
      id="contact"
      className={`py-20 px-6 ${
        darkMode
          ? 'bg-slate-950 text-white'
          : 'bg-slate-100 text-slate-900'
      }`}
    >
      <div className="max-w-3xl mx-auto text-center">

        <h2 className="text-3xl font-bold text-blue-400 mb-6">
          Contact Me
        </h2>

        <p className={`mb-8 ${
          darkMode ? 'text-slate-400' : 'text-slate-600'
        }`}>
          Interested in working together or have a question?
          Feel free to reach out!
        </p>

        <a
          href="mailto:your-email@example.com"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          Send Me an Email
        </a>

      </div>
    </section>
  );
}

export default Contact;