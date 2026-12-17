import { motion, useScroll } from "motion/react";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-white origin-left z-[100] pointer-events-none"
      style={{
        scaleX: scrollYProgress
      }}
    />
  );
}

export default ScrollProgress;
