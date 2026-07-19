import Tilt from "react-parallax-tilt";
import Typing from "react-typing-effect";

import {
  GitHub,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
} from "lucide-react";

import { toast } from "react-toastify";
import profile from "../assets/profile.jpeg";

export default function Hero() {

  const downloadCV = () => {
    toast.success("Downloading Resume...");
  };

  return (
    <section
      className="min-h-screen flex items-center justify-center
      bg-white dark:bg-slate-950
      transition-all duration-500
      pt-28 px-6"
    >
      <div
        className="max-w-7xl w-full grid
        lg:grid-cols-2 gap-20 items-center"
      >

        {/* LEFT */}

        <div>

          <p className="text-xl font-medium text-cyan-500">

            Hello, I'm

          </p>

          <h1
            className="mt-2
            text-6xl font-black"
          >
            Rohan
          </h1>

          <h2
            className="mt-5
            text-3xl font-semibold"
          >
            I'm a{" "}

            <Typing
              text={[
                "Frontend Developer",
                "React Developer",
                "MERN Stack Developer",
                "AI Enthusiast"
              ]}
              speed={80}
              eraseSpeed={40}
              typingDelay={500}
              eraseDelay={2000}
              className="text-cyan-500"
            />

          </h2>

          <p
            className="mt-8 max-w-xl
            text-gray-600
            dark:text-gray-400
            leading-8"
          >
            Passionate Full Stack Developer specializing in
            MERN Stack, AI Integration and creating modern,
            responsive web applications with exceptional UI/UX.
          </p>

          {/* Social */}

          <div className="flex gap-5 mt-10">
  {[GitHub, Linkedin, Mail].map((Icon, index) => (
    <a
      key={index}
      href="#"
      className="group"
    >
      <div
        className="
          p-4
          rounded-full
          border
          border-cyan-500
          hover:bg-cyan-500
          transition-all
          duration-500
          hover:-translate-y-2
        "
      >
        <Icon
          size={22}
          className="group-hover:text-white transition-colors duration-300"
        />
      </div>
    </a>
  ))}
</div>
          {/* Buttons */}

          <div className="flex gap-6 mt-12">

            <button
              onClick={downloadCV}
              className="
              flex items-center gap-3

              bg-cyan-500

              hover:bg-cyan-400

              text-white

              px-8 py-4

              rounded-full

              font-semibold

              shadow-[0_0_30px_#06b6d4]

              transition
              duration-500
              hover:scale-105"
            >

              <Download size={20} />

              Download CV

            </button>

            <button
              onClick={() => toast.info("Let's Connect 🚀")}
              className="
              flex items-center gap-2

              border

              border-cyan-500

              px-8

              py-4

              rounded-full

              hover:bg-cyan-500

              hover:text-white

              transition"
            >

              Contact

              <ArrowRight size={18} />

            </button>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex justify-center">

          <Tilt
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            glareEnable={true}
            glareMaxOpacity={0.35}
            scale={1.05}
            transitionSpeed={2000}
          >

            <div
              className="relative
              w-[420px]
              h-[420px]"
            >

              <div
                className="absolute inset-0
                rounded-full
                blur-3xl
                bg-cyan-500/40"
              />
<img
  src={profile}
  alt="Profile"
  className="
    relative
    w-full
    h-full
    rounded-full
    border-8
    border-cyan-500
    object-cover
    shadow-[0_0_60px_#06b6d4]
  "
/>

            </div>

          </Tilt>

        </div>

      </div>
    </section>
  );
}