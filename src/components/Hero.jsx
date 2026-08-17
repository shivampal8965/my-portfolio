function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center justify-center px-6 pt-20"
    >
      <div className="mx-auto max-w-4xl text-center">

        <p className="mb-4 text-lg font-medium text-blue-400">
          Hello, I'm
        </p>

        <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
          Shivam Pal
        </h1>

        <h2 className="mt-5 text-2xl font-semibold text-gray-300 md:text-3xl">
          Aspiring Data Scientist
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
          I build data-driven solutions using Python, SQL,
          Machine Learning and Data Visualization.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <a
            href="#projects"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            download
            className="rounded-lg border border-gray-600 px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            Download Resume
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;