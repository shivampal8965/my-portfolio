function Experience() {
  return (
    <section id="experience" className="bg-slate-900 px-6 py-24">

      <div className="mx-auto max-w-6xl">

        <p className="font-medium text-blue-400">
          Experience
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          Internship Experience
        </h2>

        <div className="mt-10 rounded-2xl border border-white/10 bg-slate-950 p-8">

          <div className="flex flex-col justify-between gap-4 md:flex-row">

            <div>
              <h3 className="text-2xl font-bold text-white">
                Full Stack Development Intern
              </h3>

              <p className="mt-2 text-blue-400">
                Cognifyz Technologies
              </p>
            </div>

            <p className="text-gray-500">
              Internship
            </p>

          </div>

          <ul className="mt-6 space-y-3 text-gray-400">
            <li>• Worked on full-stack web development tasks.</li>
            <li>• Developed responsive user interfaces.</li>
            <li>• Worked with frontend and backend technologies.</li>
            <li>• Practiced API integration and database concepts.</li>
            <li>• Improved debugging and problem-solving skills.</li>
          </ul>

        </div>

      </div>
    </section>
  );
}

export default Experience;