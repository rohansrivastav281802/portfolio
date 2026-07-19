import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  Heart,
  ArrowUp,
} from "lucide-react";

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/yourusername",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/yourusername",
    },
    {
      icon: Instagram,
      href: "https://instagram.com/yourusername",
    },
    {
      icon: Mail,
      href: "mailto:yourmail@gmail.com",
    },
  ];

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-slate-950 text-white">

      {/* Gradient Line */}

      <div className="h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600"></div>

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-3 gap-14">

          {/* Left */}

          <div>

            <h2 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Rohan
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              Passionate Full Stack MERN Developer and AI Enthusiast
              dedicated to building modern, responsive and scalable
              web applications with exceptional user experiences.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-cyan-500 px-5 py-2 text-cyan-400">
              💻 Built with React + Tailwind CSS
            </div>

          </div>

          {/* Navigation */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {navLinks.map((item) => (

                <li key={item.name}>

                  <a
                    href={item.href}
                    className="group inline-flex items-center text-slate-400 hover:text-cyan-400 transition"
                  >
                    <span className="w-0 h-[2px] bg-cyan-500 mr-0 group-hover:w-5 group-hover:mr-3 transition-all duration-300"></span>

                    {item.name}

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Connect With Me
            </h3>

            <div className="flex gap-4">

              {socialLinks.map(({ icon: Icon, href }, index) => (

                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                  w-14
                  h-14

                  rounded-full

                  border

                  border-slate-700

                  flex

                  items-center

                  justify-center

                  hover:border-cyan-500

                  hover:bg-cyan-500

                  hover:-translate-y-2

                  transition-all

                  duration-300"
                >
                  <Icon size={22} />
                </a>

              ))}

            </div>

            <p className="mt-8 text-slate-400 leading-7">
              📧 yourmail@gmail.com
            </p>

            <p className="text-slate-400">
              📍 Gorakhpur, Uttar Pradesh, India
            </p>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-16 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-slate-400 flex items-center gap-2">

            © {currentYear} Rohan.

            Made with

            <Heart
              size={18}
              className="text-red-500 fill-red-500 animate-pulse"
            />

            using React & Tailwind CSS.

          </p>

          {/* Scroll Top */}

          <button
            onClick={scrollTop}
            className="
            w-14
            h-14

            rounded-full

            bg-gradient-to-r

            from-cyan-500

            to-blue-600

            hover:scale-110

            transition-all

            duration-300

            shadow-lg

            shadow-cyan-500/30"
          >
            <ArrowUp className="mx-auto" />
          </button>

        </div>

      </div>

    </footer>
  );
}