import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Moon, Sun } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Experiences", path: "/experiences" },
  { name: "About Me", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(
    localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }, [darkMode]);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-xl dark:bg-slate-950/70">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <NavLink
          to="/"
          className="text-3xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
        >
          Rohan
        </NavLink>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-2 lg:flex">

          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `group relative overflow-hidden rounded-full px-5 py-2 font-medium transition-all duration-500 ${
                  isActive
                    ? "text-cyan-500"
                    : "text-gray-700 dark:text-gray-300"
                }`
              }
            >
              <span className="relative z-10">
                {item.name}
              </span>

              {/* Animated Background */}

              <span className="absolute inset-0 scale-x-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 transition-transform duration-500 origin-left group-hover:scale-x-100"></span>

              {/* Text Color */}

              <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 transition duration-500 group-hover:opacity-100">
                {item.name}
              </span>

              {/* Bottom Glow */}

              <span className="absolute left-1/2 bottom-0 h-[3px] w-0 -translate-x-1/2 rounded-full bg-cyan-400 transition-all duration-500 group-hover:w-3/4"></span>
            </NavLink>
          ))}
        </nav>

        {/* Right Side */}

        <div className="flex items-center gap-3">

          {/* Theme Toggle */}

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-full border border-gray-300 p-2 transition hover:rotate-180 hover:bg-cyan-500 hover:text-white dark:border-slate-700"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Mobile Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}

      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="space-y-3 border-t bg-white p-5 dark:bg-slate-950">

          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-cyan-500 text-white"
                    : "hover:bg-cyan-500 hover:text-white"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

        </div>
      </div>
    </header>
  );
}