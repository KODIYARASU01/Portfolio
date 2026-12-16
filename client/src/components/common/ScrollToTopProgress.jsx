import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { smoothEase } from "../../utils/motion";

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScrollToTopProgress() {
  const [isVisible, setIsVisible] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();

  // Smooth spring for circular progress ring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  // Circular stroke dash offset (0% progress = full circle hidden, 100% = full ring drawn)
  const [dashOffset, setDashOffset] = useState(CIRCUMFERENCE);

  useEffect(() => {
    const unsubscribeProgress = smoothProgress.on("change", (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));
      setDashOffset(CIRCUMFERENCE * (1 - clamped));
    });

    const unsubscribeScrollY = scrollY.on("change", (latestY) => {
      setIsVisible(latestY > 260);
    });

    return () => {
      unsubscribeProgress();
      unsubscribeScrollY();
    };
  }, [scrollY, smoothProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.85 }}
          transition={{ duration: 0.28, ease: smoothEase }}
          className="fixed right-2 bottom-17 z-50 md:right-5 md:bottom-5"
        >
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            animate={{ y: [0, -4, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="group relative flex h-13 w-13 items-center justify-center rounded-full border border-white/12 bg-[#070c18]/90 text-cyan-300 shadow-[0_12px_36px_rgba(2,6,23,0.85)] backdrop-blur-2xl transition-colors duration-200 hover:border-cyan-400/50 hover:text-white"
          >
            {/* Ambient Glow Behind Button */}
            <span className="pointer-events-none absolute inset-0 rounded-full bg-cyan-400/10 blur-md transition-opacity duration-200 group-hover:opacity-100" />

            {/* Circular Scroll Progress SVG Ring */}
            <svg
              viewBox="0 0 52 52"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="scrollRingGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="55%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>

              {/* Track Ring */}
              <circle
                cx="26"
                cy="26"
                r={RADIUS}
                fill="none"
                stroke="rgba(148, 163, 184, 0.16)"
                strokeWidth="2.5"
              />

              {/* Animated Progress Ring */}
              <circle
                cx="26"
                cy="26"
                r={RADIUS}
                fill="none"
                stroke="url(#scrollRingGrad)"
                strokeWidth="2.75"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
              />
            </svg>

            {/* Animated Arrow Icon */}
            <ArrowUp className="relative z-10 h-4 w-4 text-cyan-300 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-white" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
