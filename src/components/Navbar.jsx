function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        <a href="#home" className="text-2xl font-bold text-white">
          Shivam<span className="text-blue-500">.</span>
        </a>

        <div className="hidden gap-6 md:flex">
          <a href="#home" className="text-gray-300 hover:text-blue-400">
            Home
          </a>

          <a href="#about" className="text-gray-300 hover:text-blue-400">
            About
          </a>

          <a href="#skills" className="text-gray-300 hover:text-blue-400">
            Skills
          </a>

          <a href="#projects" className="text-gray-300 hover:text-blue-400">
            Projects
          </a>

          <a href="#education" className="text-gray-300 hover:text-blue-400">
            Education
          </a>

          <a href="#contact" className="text-gray-300 hover:text-blue-400">
            Contact
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;