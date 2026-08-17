const certifications = [
  "HP LIFE — Agile Project Management",
  "Test Automation University",
  "NISM — Financial Literacy Quiz",
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-slate-950 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        <p className="font-medium text-blue-400">
          Certifications
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          Learning & Certifications
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">

          {certifications.map((certificate) => (
            <div
              key={certificate}
              className="rounded-2xl border border-white/10 bg-slate-900 p-6"
            >
              <div className="text-3xl">
                🏆
              </div>

              <h3 className="mt-4 font-semibold text-white">
                {certificate}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;