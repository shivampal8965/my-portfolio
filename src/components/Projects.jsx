const projects = [
  {
    title: "Customer Churn Prediction",
    description:
      "Machine learning model that predicts whether a customer is likely to leave a service.",
    tech: "Python • Pandas • Scikit-learn • SQL",
    github: "#",
  },
  {
    title: "E-Commerce Sales Analysis",
    description:
      "Exploratory data analysis project analyzing sales, customers, products and revenue trends.",
    tech: "Python • Pandas • NumPy • SQL • Seaborn",
    github: "#",
  },
  {
    title: "Customer Segmentation",
    description:
      "Unsupervised machine learning project that groups customers based on their purchasing behavior.",
    tech: "Python • Pandas • K-Means • Matplotlib",
    github: "#",
  },
  {
    title: "House Price Prediction",
    description:
      "Regression model that predicts house prices using property-related features.",
    tech: "Python • Pandas • Scikit-learn",
    github: "#",
  },
  {
    title: "HealthMate",
    description:
      "AI-powered symptom and risk analysis application built using Python and Flask.",
    tech: "Python • Flask • HTML • CSS • JavaScript",
    github: "#",
  },
  {
    title: "Mental Health AI System",
    description:
      "Digital platform concept providing AI-assisted mental health support and resources.",
    tech: "React • Node.js • MongoDB • AI/ML",
    github: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="px-6 py-24">

      <div className="mx-auto max-w-6xl">

        <p className="text-blue-400 font-medium">
          My Work
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          Featured Projects
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl border border-white/10 bg-slate-900 p-6 transition hover:-translate-y-2 hover:border-blue-500/50"
            >

              <h3 className="text-xl font-bold text-white">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                {project.description}
              </p>

              <p className="mt-5 text-sm text-blue-400">
                {project.tech}
              </p>

              <a
                href={project.github}
                className="mt-6 inline-block text-sm font-semibold text-white hover:text-blue-400"
              >
                View on GitHub →
              </a>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;