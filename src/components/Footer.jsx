import { ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-neutral-800">

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-center md:text-left">

        <div>
          <h2 className="text-2xl font-bold">
            US.
          </h2>

          <p className="text-neutral-500 text-sm mt-2">
            © {new Date().getFullYear()} Utsav Singh.
          </p>
        </div>

        <p className="text-neutral-500 text-sm">
          Designed & built by me.
        </p>

        <a
          href="#top"
          className="flex items-center gap-2 text-neutral-400 hover:text-white transition text-sm"
        >
          Back to top
          <ArrowUp size={16} />
        </a>

      </div>

    </footer>
  );
}

export default Footer;
