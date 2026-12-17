import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">

      <nav className="relative max-w-5xl mx-auto flex items-center justify-between px-6 py-3 rounded-full border border-white/10 bg-neutral-900/70 backdrop-blur-xl shadow-xl">

        <a
          href="#top"
          className="text-2xl font-bold tracking-tight"
        >
          US.
        </a>

        {/* Desktop navigation */}

        <div className="hidden md:flex items-center gap-8">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-neutral-400 hover:text-white transition"
            >
              {link.name}
            </a>
          ))}

        </div>

        <a
          href="#contact"
          className="hidden md:block bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-neutral-300 transition"
        >
          Contact
        </a>

        {/* Mobile menu button */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile navigation */}

        {isOpen && (
          <div
            id="mobile-menu"
            className="absolute top-full mt-3 left-0 right-0 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex flex-col gap-5 md:hidden"
          >

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-neutral-300 hover:text-white"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="bg-white text-black rounded-full px-5 py-3 text-center"
            >
              Contact
            </a>

          </div>
        )}

      </nav>

    </header>
  );
}

export default Navbar;
