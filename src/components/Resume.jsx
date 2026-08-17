function Resume() {
  return (
    <section id="resume" className="bg-slate-900 px-6 py-24">

      <div className="mx-auto max-w-4xl text-center">

        <p className="text-blue-400 font-medium">
          Resume
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          Interested in Working Together?
        </h2>

        <p className="mt-5 text-gray-400">
          Download my resume to learn more about my education,
          skills and projects.
        </p>

        <a
          href="/resume.pdf"
          download
          className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Download Resume
        </a>

      </div>

    </section>
  );
}

export default Resume;