import {
  Briefcase,
  GraduationCap,
  Award,
  Calendar,
} from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer Intern",
    company: "ABC Technologies",
    duration: "Jan 2026 - Present",
    icon: <Briefcase size={24} />,
    color: "bg-cyan-500",
    description:
      "Built scalable MERN applications, integrated REST APIs, improved website performance, and collaborated with cross-functional teams.",
    skills: ["React", "Node.js", "MongoDB", "Express"],
  },

  {
    title: "B.Tech CSE (AI & ML)",
    company: "Institute of Technology & Management, GIDA",
    duration: "2023 - 2027",
    icon: <GraduationCap size={24} />,
    color: "bg-purple-500",
    description:
      "Studying Computer Science with specialization in Artificial Intelligence & Machine Learning. Focused on Full Stack Development, DSA, and AI.",
    skills: ["AI/ML", "Python", "Java", "DBMS"],
  },

  {
    title: "Open Source Contributor",
    company: "GitHub",
    duration: "2025 - Present",
    icon: <Award size={24} />,
    color: "bg-emerald-500",
    description:
      "Contributed to open-source repositories, fixed bugs, enhanced documentation, and collaborated with developers worldwide.",
    skills: ["Git", "GitHub", "Collaboration"],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 bg-gray-50 dark:bg-slate-900 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-cyan-500 font-semibold">
            Journey
          </p>

          <h2 className="text-5xl font-extrabold mt-3 dark:text-white">
            Experience & Education
          </h2>

          <div className="w-28 h-1 bg-cyan-500 rounded-full mx-auto mt-5"></div>

        </div>

        {/* Timeline */}

        <div className="relative">

          {/* Vertical Line */}

          <div className="absolute left-6 md:left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500 rounded-full"></div>

          {experiences.map((item, index) => (

            <div
              key={index}
              className={`relative mb-16 flex items-center ${
                index % 2 === 0
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              }`}
            >

              {/* Card */}

              <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-8">

                <div
                  className="
                  rounded-3xl
                  bg-white
                  dark:bg-slate-800

                  p-7

                  shadow-lg

                  border

                  border-transparent

                  hover:border-cyan-500

                  hover:-translate-y-2

                  hover:shadow-cyan-500/20

                  transition-all

                  duration-500"
                >

                  <div className="flex justify-between items-start">

                    <div>

                      <h3 className="text-2xl font-bold dark:text-white">
                        {item.title}
                      </h3>

                      <p className="text-cyan-500 font-semibold mt-1">
                        {item.company}
                      </p>

                    </div>

                    <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">

                      <Calendar size={16} />

                      {item.duration}

                    </span>

                  </div>

                  <p className="mt-5 leading-7 text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-6">

                    {item.skills.map((skill) => (

                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 text-sm font-medium"
                      >
                        {skill}
                      </span>

                    ))}

                  </div>

                </div>

              </div>

              {/* Timeline Icon */}

              <div
                className={`
                absolute

                left-6

                md:left-1/2

                -translate-x-1/2

                flex

                items-center

                justify-center

                w-14

                h-14

                rounded-full

                text-white

                shadow-xl

                ${item.color}
                `}
              >
                {item.icon}
              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}