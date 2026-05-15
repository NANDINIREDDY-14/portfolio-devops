function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">
          Nandini.dev
        </h1>

        <div className="flex gap-6 text-slate-300">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="h-[90vh] flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl font-bold mb-6">
          Hi, I'm Nandini Reddy
        </h1>

        <p className="text-2xl text-slate-400 max-w-2xl mb-8">
          CSE Student • Web Developer • DevOps Learner • Cloud Enthusiast
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-2xl text-lg">
          View My Work
        </button>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-8 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-slate-400 text-lg leading-8">
          Passionate Computer Science Engineering student interested in
          Web Development, DevOps, Cloud Computing, Automation,
          and Data Analytics.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-8 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">
          Skills
        </h2>

        <div className="flex flex-wrap gap-4">
          {[
            "React",
            "Docker",
            "GitHub Actions",
            "AWS",
            "Node.js",
            "Git",
            "Linux",
            "Tailwind CSS"
          ].map(skill => (
            <div
              key={skill}
              className="bg-slate-900 border border-slate-800 px-6 py-3 rounded-2xl"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-4">
              DevOps Portfolio
            </h3>

            <p className="text-slate-400">
              Automated deployment portfolio using Docker,
              GitHub Actions, and cloud hosting.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-4">
              Dockerized URL Shortener
            </h3>

            <p className="text-slate-400">
              URL shortener application with CI/CD pipeline
              and Docker deployment.
            </p>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-8 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-8">
          Contact
        </h2>

        <div className="space-y-4 text-slate-400 text-lg">
          <p>Email: yourmail@example.com</p>
          <p>LinkedIn: linkedin.com/in/yourprofile</p>
          <p>GitHub: github.com/yourusername</p>
        </div>
      </section>

    </div>
  )
}

export default App