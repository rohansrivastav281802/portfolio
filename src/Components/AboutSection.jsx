import {
  User,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  Download,
} from "lucide-react";

import { toast } from "react-toastify";

export default function AboutSection() {
  const downloadCV = () => {
    toast.success("Resume Download Started 🚀");
  };

  const stats = [
    {
      number: "15+",
      label: "Projects Completed",
    },
    {
      number: "10+",
      label: "Technologies",
    },
    {
      number: "2+",
      label: "Years Learning",
    },
    {
      number: "100%",
      label: "Dedication",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-slate-950 transition-all duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-cyan-500 font-semibold">
            About Me
          </p>

          <h2 className="text-5xl font-extrabold mt-3 dark:text-white">
            Know Me Better
          </h2>

          <div className="w-28 h-1 bg-cyan-500 rounded-full mx-auto mt-5"></div>

        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <div>

            <div className="inline-flex items-center gap-3 bg-cyan-500/10 text-cyan-500 px-5 py-2 rounded-full">

              <User size={20} />

              <span className="font-semibold">
                Full Stack Developer
              </span>

            </div>

            <h2 className="text-5xl font-black mt-6 dark:text-white">
              Hi, I'm
              <span className="text-cyan-500"> Rohan</span>
            </h2>

            <p className="mt-8 leading-8 text-gray-600 dark:text-gray-400">

              I'm a passionate Full Stack MERN Developer and AI enthusiast
              currently pursuing B.Tech in Computer Science Engineering
              (AI & ML). I enjoy building modern web applications that are
              fast, scalable, responsive and user-friendly.

            </p>

            <p className="mt-6 leading-8 text-gray-600 dark:text-gray-400">

              I love solving real-world problems using technology,
              continuously learning new frameworks, and creating
              impactful digital experiences.

            </p>

            {/* Personal Details */}

            <div className="grid sm:grid-cols-2 gap-6 mt-10">

              <div className="flex items-center gap-4">

                <GraduationCap className="text-cyan-500" />

                <div>

                  <h4 className="font-semibold dark:text-white">
                    Education
                  </h4>

                  <p className="text-gray-500 dark:text-gray-400">
                    B.Tech CSE (AI & ML)
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <MapPin className="text-cyan-500" />

                <div>

                  <h4 className="font-semibold dark:text-white">
                    Location
                  </h4>

                  <p className="text-gray-500 dark:text-gray-400">
                    Gorakhpur, India
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <Mail className="text-cyan-500" />

                <div>

                  <h4 className="font-semibold dark:text-white">
                    Email
                  </h4>

                  <p className="text-gray-500 dark:text-gray-400">
                    yourmail@gmail.com
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <Phone className="text-cyan-500" />

                <div>

                  <h4 className="font-semibold dark:text-white">
                    Phone
                  </h4>

                  <p className="text-gray-500 dark:text-gray-400">
                    +91 XXXXX XXXXX
                  </p>

                </div>

              </div>

            </div>

            {/* Button */}

            <button
              onClick={downloadCV}
              className="
              mt-10

              flex

              items-center

              gap-3

              bg-cyan-500

              hover:bg-cyan-400

              text-white

              px-8

              py-4

              rounded-full

              font-semibold

              transition-all

              duration-300

              hover:scale-105

              shadow-lg
              shadow-cyan-500/30"
            >

              <Download size={20} />

              Download Resume

            </button>

          </div>

          {/* Right */}

          <div className="grid grid-cols-2 gap-6">

            {stats.map((item) => (

              <div
                key={item.label}
                className="
                rounded-3xl

                bg-gray-100

                dark:bg-slate-900

                p-8

                text-center

                border

                border-transparent

                hover:border-cyan-500

                hover:-translate-y-2

                hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]

                transition-all

                duration-500"
              >

                <h3 className="text-5xl font-black text-cyan-500">
                  {item.number}
                </h3>

                <p className="mt-4 font-medium text-gray-600 dark:text-gray-400">
                  {item.label}
                </p>

              </div>

            ))}

            {/* Quote Card */}

            <div
              className="
              col-span-2

              rounded-3xl

              bg-gradient-to-r

              from-cyan-500

              to-blue-600

              text-white

              p-8

              text-center

              shadow-xl"
            >

              <h3 className="text-2xl font-bold">
                "Code. Learn. Build. Repeat."
              </h3>

              <p className="mt-4 text-cyan-100">
                Passionate about creating meaningful software that solves real-world problems.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}