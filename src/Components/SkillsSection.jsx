import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
  FaGithub,
  FaJava,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiPython,
  SiCplusplus,
  SiPostman,
} from "react-icons/si";

const skills = [
  {
    title: "Frontend",
    color: "from-cyan-500 to-blue-500",
    items: [
      { name: "HTML", icon: <FaHtml5 />, level: 95 },
      { name: "CSS", icon: <FaCss3Alt />, level: 90 },
      { name: "JavaScript", icon: <FaJsSquare />, level: 88 },
      { name: "React", icon: <FaReact />, level: 90 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 92 },
    ],
  },

  {
    title: "Backend",
    color: "from-emerald-500 to-green-600",
    items: [
      { name: "Node.js", icon: <FaNodeJs />, level: 88 },
      { name: "Express.js", icon: <SiExpress />, level: 85 },
      { name: "MongoDB", icon: <SiMongodb />, level: 86 },
      { name: "MySQL", icon: <SiMysql />, level: 82 },
      { name: "Firebase", icon: <SiFirebase />, level: 78 },
    ],
  },

  {
    title: "Languages & Tools",
    color: "from-purple-500 to-pink-500",
    items: [
      { name: "Java", icon: <FaJava />, level: 85 },
      { name: "Python", icon: <SiPython />, level: 82 },
      { name: "C++", icon: <SiCplusplus />, level: 80 },
      { name: "Git", icon: <FaGitAlt />, level: 88 },
      { name: "GitHub", icon: <FaGithub />, level: 90 },
      { name: "Postman", icon: <SiPostman />, level: 84 },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 bg-gray-50 dark:bg-slate-900 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-cyan-500 font-semibold tracking-widest uppercase">
            What I Know
          </p>

          <h2 className="text-5xl font-extrabold mt-3 dark:text-white">
            My Skills
          </h2>

          <div className="w-28 h-1 bg-cyan-500 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {skills.map((category) => (

            <div
              key={category.title}
              className="
              rounded-3xl
              bg-white
              dark:bg-slate-800
              p-8
              shadow-lg
              border
              border-transparent
              hover:border-cyan-500
              hover:-translate-y-3
              hover:shadow-cyan-500/30
              transition-all
              duration-500"
            >

              <div
                className={`inline-block px-5 py-2 rounded-full text-white font-semibold bg-gradient-to-r ${category.color}`}
              >
                {category.title}
              </div>

              <div className="space-y-6 mt-8">

                {category.items.map((skill) => (

                  <div key={skill.name}>

                    <div className="flex justify-between mb-2">

                      <div className="flex items-center gap-3">

                        <span className="text-2xl text-cyan-500">
                          {skill.icon}
                        </span>

                        <span className="font-medium dark:text-white">
                          {skill.name}
                        </span>

                      </div>

                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {skill.level}%
                      </span>

                    </div>

                    <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">

                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 transition-all duration-1000"
                        style={{
                          width: `${skill.level}%`,
                        }}
                      ></div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}