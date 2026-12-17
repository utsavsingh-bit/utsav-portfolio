import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion
} from "motion/react";

function Background() {
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(pointer: fine)"
    );

    if (reduceMotion || !finePointer.matches) {
      return;
    }

    function handleMouseMove(event) {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    }

    window.addEventListener(
      "pointermove",
      handleMouseMove
    );

    return () => {
      window.removeEventListener(
        "pointermove",
        handleMouseMove
      );
    };
  }, [mouseX, mouseY, reduceMotion]);

  const spotlight = useMotionTemplate`
    radial-gradient(
      350px circle at ${mouseX}px ${mouseY}px,
      rgba(255,255,255,0.055),
      transparent 80%
    )
  `;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
    >

      {/* Static spotlight */}

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.07), transparent 65%)"
        }}
      />

      {/* Grid background */}

      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(255,255,255,0.05) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255,255,255,0.05) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "60px 60px"
        }}
      />

      {/* Mouse-following spotlight */}

      {!reduceMotion && (
        <motion.div
          className="absolute inset-0"
          style={{ background: spotlight }}
        />
      )}

    </div>
  );
}

export default Background;
