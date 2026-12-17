import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const email = "utsav.singh24@st.niituniversity.in";
const github = "https://github.com/utsavsingh-bit";
const linkedin = "https://www.linkedin.com/in/utsav-singh-57658526a/";

function Contact() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-24 border-t border-neutral-800"
    >
      <p className="text-neutral-500 text-sm tracking-widest mb-12">
        04 / GET IN TOUCH
      </p>

      <div className="text-center max-w-3xl mx-auto">

        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>

          <p className="text-neutral-400 text-sm">
            Open to internship opportunities
          </p>
        </div>

        <h2 className="text-4xl md:text-7xl font-bold tracking-tight">
          Let's build something meaningful.
        </h2>

        <p className="text-neutral-400 leading-relaxed mt-6 max-w-xl mx-auto">
          Have an opportunity, an interesting project
          or just want to connect? I'd love to hear
          from you.
        </p>

        <a
          href={`mailto:${email}`}
          className="inline-flex items-center gap-3 bg-white text-black px-6 py-3 md:px-8 md:py-4 rounded-full font-medium mt-7 md:mt-10 hover:bg-neutral-300 transition"
        >
          Say Hello
          <ArrowUpRight size={20} />
        </a>

        <div className="flex justify-center gap-4 mt-6 md:mt-10">

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          className="border border-neutral-700 rounded-full p-3 md:p-4 hover:bg-white hover:text-black transition"          >
            <FaGithub size={22} />
          </a>

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          className="border border-neutral-700 rounded-full p-3 md:p-4 hover:bg-white hover:text-black transition"          >
            <FaLinkedin size={22} />
          </a>

          <a
            href={`mailto:${email}`}
            aria-label="Email"
          className="border border-neutral-700 rounded-full p-3 md:p-4 hover:bg-white hover:text-black transition"          >
            <Mail size={22} />
          </a>

        </div>
      </div>
    </section>
  );
}

export default Contact;
