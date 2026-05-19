import React from "react";

function validatePortfolioData(projects, skills) {
  const errors = [];

  if (!Array.isArray(projects) || projects.length === 0) {
    errors.push("At least one project is required.");
  }

  projects.forEach((project, index) => {
    if (!project.title) errors.push(`Project ${index + 1} is missing a title.`);
    if (!project.description) errors.push(`Project ${index + 1} is missing a description.`);
    if (!Array.isArray(project.tech) || project.tech.length === 0) {
      errors.push(`Project ${index + 1} needs at least one technology.`);
    }
    if (!project.github) errors.push(`Project ${index + 1} is missing a GitHub link.`);
    if (!project.demo) errors.push(`Project ${index + 1} is missing a demo link.`);
  });

  if (!Array.isArray(skills) || skills.length === 0) {
    errors.push("At least one skill is required.");
  }

  return errors;
}

export default function PortfolioWebsite() {
  const projects = [
    {
      title: "Campus Lost & Found App",
      description:
        "A web app that helps students report lost items, upload photos, search found items, and contact owners safely.",
      tech: ["React", "Firebase", "Cloud Storage"],
      github: "#",
      demo: "#",
    },
    {
      title: "Study Planner & Doubt Tracker",
      description:
        "A student productivity app that creates study plans, tracks weak topics, and stores repeated doubts for revision.",
      tech: ["React", "JavaScript", "Supabase"],
      github: "#",
      demo: "#",
    },
    {
      title: "Resume Analyzer Tool",
      description:
        "A tool that checks student resumes and gives feedback on missing skills, weak wording, and project quality.",
      tech: ["Python", "FastAPI", "React"],
      github: "#",
      demo: "#",
    },
  ];

  const skills = ["HTML", "CSS", "JavaScript", "React", "Python", "Java", "SQL", "GitHub"];
  const dataErrors = validatePortfolioData(projects, skills);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {dataErrors.length > 0 && (
        <div className="border-b border-red-500/30 bg-red-950 px-6 py-3 text-sm text-red-100">
          Portfolio data needs fixing: {dataErrors.join(" ")}
        </div>
      )}

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-lg font-bold tracking-tight">Rakshitha R</h1>
          <div className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Engineering Student
          </p>
          <h2 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
            Hi, I’m Rakshitha. I build useful web projects.
          </h2>
          <p className="mb-8 max-w-xl text-lg leading-8 text-slate-300">
            I am an engineering student interested in software development, web development, and building practical projects that solve real student problems.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-2xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300"
            >
              View Projects
            </a>
            <a
              href="#"
              className="rounded-2xl border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-cyan-400/20 text-4xl font-black text-cyan-300">
            RR
          </div>
          <h3 className="mb-3 text-2xl font-bold">Software Developer in Progress</h3>
          <p className="mb-6 text-slate-300">
            Currently learning programming, building projects, and preparing for internships and software roles.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-900 p-4">
              <p className="mb-2 text-2xl">&lt;/&gt;</p>
              <p className="font-semibold">Web Development</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-4">
              <p className="mb-2 text-2xl">🎓</p>
              <p className="font-semibold">Engineering Student</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-10">
          <h2 className="mb-4 text-3xl font-bold">About Me</h2>
          <p className="max-w-4xl text-lg leading-8 text-slate-300">
            I am an engineering student focused on improving my coding skills and building real-world projects. My goal is to become a software developer by learning consistently, creating useful applications, and showcasing my work through GitHub and this portfolio.
          </p>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-bold">Skills</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center font-semibold text-slate-100 hover:bg-white/10"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-bold">Projects</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-xl transition hover:-translate-y-1 hover:bg-white/10"
            >
              <h3 className="mb-3 text-xl font-bold">{project.title}</h3>
              <p className="mb-5 text-sm leading-7 text-slate-300">{project.description}</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 text-sm font-semibold">
                <a href={project.github} className="text-slate-200 hover:text-cyan-300">
                  GitHub
                </a>
                <a href={project.demo} className="text-slate-200 hover:text-cyan-300">
                  Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-[2rem] border border-white/10 bg-cyan-400 p-8 text-slate-950 md:p-10">
          <h2 className="mb-4 text-3xl font-extrabold">Let’s Connect</h2>
          <p className="mb-6 max-w-2xl text-lg">
            I am open to internships, project collaborations, and learning opportunities.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="mailto:rakshitharr28600@gmail.com" className="rounded-2xl bg-slate-950 px-5 py-3 font-semibold text-white">
              Email
            </a>
            <a href="#" className="rounded-2xl bg-slate-950 px-5 py-3 font-semibold text-white">
              GitHub
            </a>
            <a href="#" className="rounded-2xl bg-slate-950 px-5 py-3 font-semibold text-white">
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
        © 2026 Rakshitha R. Built with React.
      </footer>
    </main>
  );
}