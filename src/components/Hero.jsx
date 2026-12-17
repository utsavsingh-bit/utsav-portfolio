import { motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0
  }
};

function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 grid md:grid-cols-2 gap-12 items-center">

      {/* Introduction */}

      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.15 }}
      >

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="text-neutral-400 tracking-[0.3em] text-sm mb-6"
        >
          HELLO, I'M
        </motion.p>

        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold tracking-tight leading-none"
        >
          UTSAV
          <br />
          SINGH.
        </motion.h1>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="text-xl md:text-2xl text-neutral-300 mt-6"
        >
          Aspiring Software Developer
        </motion.h2>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="text-neutral-400 mt-5 max-w-lg leading-relaxed"
        >
          B.Tech student at NIIT University,
          specializing in Data Science.
          Passionate about building software,
          solving problems and exploring
          artificial intelligence.
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap gap-4 mt-8"
        >

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium"
          >
            View My Work
            <ArrowUpRight size={18} />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="border border-neutral-600 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-colors"
          >
          
            Contact Me
          </motion.a>

          {/* Resume Button */}

          <motion.a
            href="/resume.pdf"
            download="Utsav_Singh_Resume.pdf"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 border border-neutral-600 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-colors"
          >
            <Download size={18} />
            Resume
          </motion.a>

        </motion.div>


      </motion.div>

      {/* Photograph */}

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.25 }}
        className="flex justify-center"
      >

        <div className="relative w-full max-w-sm">

          <img
            src="/profile.jpg"
            alt="Portrait of Utsav Singh"
            className="w-full aspect-[3/4] object-cover rounded-2xl grayscale"
          />

          <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none" />

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;
