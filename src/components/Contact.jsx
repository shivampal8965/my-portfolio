function Contact() {
  return (
    <section id="contact" className="px-6 py-24">

      <div className="mx-auto max-w-4xl text-center">

        <p className="text-blue-400 font-medium">
          Contact
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          Let's Connect
        </h2>

        <p className="mt-5 text-gray-400">
          I'm open to opportunities, collaborations and
          interesting projects.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-5">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/10 px-6 py-3 text-white hover:bg-slate-900"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/10 px-6 py-3 text-white hover:bg-slate-900"
          >
            LinkedIn
          </a>

          <a
            href="mailto:your-email@example.com"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            Email Me
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact;