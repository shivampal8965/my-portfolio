const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "JavaScript", "Java", "SQL"],
  },
  {
    title: "Data Science",
    skills: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Statistics",
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      "Scikit-learn",
      "Regression",
      "Classification",
      "Clustering",
      "Feature Engineering",
    ],
  },
  {
    title: "Web & Tools",
    skills: [
      "React",
      "Tailwind CSS",
      "Git",
      "GitHub",
      "VS Code",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="bg-slate-900 px-6 py-24">

      <div className="mx-auto max-w-6xl">

        <p className="text-blue-400 font-medium">
          My Skills
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          Technologies I Work With
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-slate-950 p-6"
            >
              <h3 className="text-xl font-semibold text-white">
                {group.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-3">

                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-gray-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;