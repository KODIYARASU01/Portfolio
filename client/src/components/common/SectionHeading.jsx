import { motion } from "framer-motion";
import { fadeUpSmooth } from "../../utils/motion";

export default function SectionHeading({
  eyebrow,
  whiteText,
  accentText,
  centered = false,
}) {
  return (
    <motion.div
      variants={fadeUpSmooth}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={centered ? "text-center" : "text-left"}
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.07] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.18em] text-cyan-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          {eyebrow}
        </span>
      )}

      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
        {whiteText && <span className="text-white">{whiteText} </span>}
        {accentText && (
          <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
            {accentText}
          </span>
        )}
      </h2>

      <div
        className={`mt-3.5 h-1 w-14 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 ${
          centered ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}
