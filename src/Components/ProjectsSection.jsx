import {
  Github,
  ExternalLink,
} from "lucide-react";

import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

const projects = [
  {
    title: "AI Interview Preparation Platform",
    image: project1,
    description:
      "An AI-powered platform that generates interview questions, evaluates answers, and provides instant feedback.",

    tech: [
      "React",
      "Node",
      "Express",
      "MongoDB",
      "OpenAI",
    ],

    github: "#",
    live: "#",

    featured: true,
  },

  {
    title: "Smart Expense Tracker",

    image: project2,

    description:
      "A responsive expense management application with charts, authentication, and monthly analytics.",

    tech: [
      "React",
      "Firebase",
      "Tailwind",
      "Chart.js",
    ],

    github: "#",

    live: "#",

    featured: false,
  },

  {
    title: "Portfolio Website",

    image: project3,

    description:
      "Modern developer portfolio with animations, dark mode, and responsive UI.",

    tech: [
      "React",
      "Tailwind",
      "Framer Motion",
    ],

    github: "#",

    live: "#",

    featured: false,
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 bg-white dark:bg-slate-950 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="uppercase tracking-[6px] text-cyan-500 font-semibold">
            Portfolio
          </p>

          <h2 className="text-5xl font-extrabold mt-3 dark:text-white">
            Featured Projects
          </h2>

          <div className="w-28 h-1 rounded-full bg-cyan-500 mx-auto mt-5"></div>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">

          {projects.map((project, index) => (

            <div
              key={index}
              className="
              group
              rounded-3xl
              overflow-hidden

              bg-white/70
              dark:bg-slate-900

              backdrop-blur-xl

              border

              border-gray-200
              dark:border-slate-700

              hover:border-cyan-500

              transition-all

              duration-500

              hover:-translate-y-3

              hover:shadow-[0_20px_40px_rgba(6,182,212,0.25)]"
            >

              {/* Image */}

              <div className="relative overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-60 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                {project.featured && (

                  <span
                    className="
                    absolute

                    top-4

                    left-4

                    bg-cyan-500

                    text-white

                    text-xs

                    font-semibold

                    px-3

                    py-1

                    rounded-full"
                  >
                    Featured
                  </span>

                )}

              </div>

              {/* Content */}

              <div className="p-6">

                <h3 className="text-2xl font-bold dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-600 dark:text-gray-400 leading-7">
                  {project.description}
                </p>

                {/* Tech */}

                <div className="flex flex-wrap gap-2 mt-6">

                  {project.tech.map((tech) => (

                    <span
                      key={tech}
                      className="
                      px-3

                      py-1

                      rounded-full

                      bg-cyan-500/10

                      text-cyan-500

                      text-sm

                      font-medium"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* Buttons */}

                <div className="flex gap-4 mt-8">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                    flex-1

                    flex

                    justify-center

                    items-center

                    gap-2

                    py-3

                    rounded-xl

                    border

                    border-cyan-500

                    hover:bg-cyan-500

                    hover:text-white

                    transition"
                  >
                    <Github size={18} />

                    GitHub

                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                    flex-1

                    flex

                    justify-center

                    items-center

                    gap-2

                    py-3

                    rounded-xl

                    bg-cyan-500

                    text-white

                    hover:scale-105

                    transition"
                  >
                    <ExternalLink size={18} />

                    Live

                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>
      </div>
    </section>
  );
}