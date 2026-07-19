import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Instagram,
} from "lucide-react";

import { toast } from "react-toastify";
import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Message Sent Successfully 🚀");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="py-24 bg-gray-50 dark:bg-slate-900 transition-all duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-cyan-500 font-semibold">
            Contact
          </p>

          <h2 className="text-5xl font-extrabold dark:text-white mt-3">
            Let's Work Together
          </h2>

          <div className="w-28 h-1 bg-cyan-500 rounded-full mx-auto mt-5"></div>

          <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Have an idea, project, or opportunity? Feel free to reach out.
            I'll get back to you as soon as possible.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left Side */}

          <div>

            <div className="space-y-6">

              <div className="flex items-center gap-5 p-6 rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:-translate-y-1 hover:shadow-cyan-500/20 transition">

                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-white">
                  <Mail />
                </div>

                <div>
                  <h3 className="font-bold dark:text-white">Email</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    yourmail@gmail.com
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5 p-6 rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:-translate-y-1 hover:shadow-cyan-500/20 transition">

                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-white">
                  <Phone />
                </div>

                <div>
                  <h3 className="font-bold dark:text-white">Phone</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    +91 XXXXX XXXXX
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5 p-6 rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:-translate-y-1 hover:shadow-cyan-500/20 transition">

                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-white">
                  <MapPin />
                </div>

                <div>
                  <h3 className="font-bold dark:text-white">Location</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Gorakhpur, Uttar Pradesh, India
                  </p>
                </div>

              </div>

            </div>

            {/* Social Icons */}

            <div className="flex gap-5 mt-10">

              {[
                {
                  icon: Github,
                  link: "https://github.com/",
                },
                {
                  icon: Linkedin,
                  link: "https://linkedin.com/",
                },
                {
                  icon: Instagram,
                  link: "https://instagram.com/",
                },
              ].map(({ icon: Icon, link }, index) => (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-14 h-14 rounded-full border border-cyan-500 flex items-center justify-center hover:bg-cyan-500 hover:text-white hover:-translate-y-2 transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}

            </div>

          </div>

          {/* Right Side */}

          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8"
          >

            <div className="grid md:grid-cols-2 gap-5">

              <input
                type="text"
                placeholder="Your Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="p-4 rounded-xl border bg-transparent dark:border-slate-700 outline-none focus:border-cyan-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="p-4 rounded-xl border bg-transparent dark:border-slate-700 outline-none focus:border-cyan-500"
              />

            </div>

            <input
              type="text"
              placeholder="Subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
              className="w-full mt-5 p-4 rounded-xl border bg-transparent dark:border-slate-700 outline-none focus:border-cyan-500"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full mt-5 p-4 rounded-xl border bg-transparent dark:border-slate-700 outline-none resize-none focus:border-cyan-500"
            ></textarea>

            <button
              className="mt-8 w-full py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold flex justify-center items-center gap-3 transition-all duration-300 hover:scale-[1.02]"
            >
              <Send size={20} />
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}