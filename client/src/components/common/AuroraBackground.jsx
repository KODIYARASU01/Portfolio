// import { useEffect } from "react";
// import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

// export default function AuroraBackground() {
//   const mouseX = useMotionValue(typeof window !== "undefined" ? window.innerWidth / 2 : 600);
//   const mouseY = useMotionValue(typeof window !== "undefined" ? window.innerHeight / 3 : 300);

//   const smoothX = useSpring(mouseX, { stiffness: 75, damping: 24, mass: 0.6 });
//   const smoothY = useSpring(mouseY, { stiffness: 75, damping: 24, mass: 0.6 });

//   useEffect(() => {
//     const onMove = (e) => {
//       mouseX.set(e.clientX);
//       mouseY.set(e.clientY);
//     };
//     window.addEventListener("mousemove", onMove, { passive: true });
//     return () => window.removeEventListener("mousemove", onMove);
//   }, [mouseX, mouseY]);

//   const cursorAura = useMotionTemplate`radial-gradient(680px circle at ${smoothX}px ${smoothY}px, rgba(6, 182, 212, 0.11), rgba(139, 92, 246, 0.06) 42%, transparent 74%)`;

//   return (
//     <div
//       aria-hidden="true"
//       className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050811]"
//     >
//       {/* Top-left Cyan Mesh Orb */}
//       <motion.div
//         animate={{
//           x: [0, 35, -20, 0],
//           y: [0, -25, 20, 0],
//           scale: [1, 1.08, 0.96, 1],
//         }}
//         transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute -top-32 -left-28 h-[460px] w-[460px] rounded-full bg-cyan-500/12 blur-[120px]"
//       />

//       {/* Mid-right Violet Mesh Orb */}
//       <motion.div
//         animate={{
//           x: [0, -40, 25, 0],
//           y: [0, 35, -25, 0],
//           scale: [1, 0.95, 1.1, 1],
//         }}
//         transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute top-[22%] -right-32 h-[500px] w-[500px] rounded-full bg-violet-600/12 blur-[130px]"
//       />

//       {/* Bottom Emerald/Cyan Glow */}
//       <motion.div
//         animate={{
//           x: [0, 30, -30, 0],
//           y: [0, -20, 15, 0],
//         }}
//         transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute bottom-[-140px] left-[28%] h-[420px] w-[420px] rounded-full bg-emerald-500/8 blur-[125px]"
//       />

//       {/* Subtle Architectural Grid Overlay */}
//       <div
//         className="absolute inset-0 opacity-[0.22]"
//         style={{
//           backgroundImage: `
//             linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px),
//             linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)
//           `,
//           backgroundSize: "56px 56px",
//           maskImage:
//             "radial-gradient(ellipse 75% 65% at 50% 35%, black 35%, transparent 85%)",
//           WebkitMaskImage:
//             "radial-gradient(ellipse 75% 65% at 50% 35%, black 35%, transparent 85%)",
//         }}
//       />

//       {/* Smooth Cursor-Tracking Spotlight */}
//       <motion.div className="absolute inset-0" style={{ background: cursorAura }} />
//     </div>
//   );
// }

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

const floatingParticles = [
  { top: "18%", left: "22%", size: 2, duration: 7, delay: 0 },
  { top: "32%", left: "78%", size: 2.5, duration: 9, delay: 1.2 },
  { top: "64%", left: "16%", size: 2, duration: 8, delay: 0.5 },
  { top: "74%", left: "82%", size: 3, duration: 11, delay: 2 },
  { top: "45%", left: "52%", size: 2, duration: 10, delay: 1.5 },
  { top: "14%", left: "62%", size: 2, duration: 8.5, delay: 0.8 },
];

export default function AuroraBackground() {
  const mouseX = useMotionValue(
    typeof window !== "undefined" ? window.innerWidth / 2 : 600,
  );
  const mouseY = useMotionValue(
    typeof window !== "undefined" ? window.innerHeight / 3 : 300,
  );

  // Fast spring for the crisp inner spotlight & grid reveal
  const fastX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.3 });
  const fastY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.3 });

  // Slower, heavier spring for the trailing ambient aura (creates depth lag)
  const slowX = useSpring(mouseX, { stiffness: 45, damping: 22, mass: 0.9 });
  const slowY = useSpring(mouseY, { stiffness: 45, damping: 22, mass: 0.9 });

  useEffect(() => {
    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  // 1. Dynamic mask that reveals the bright cyan grid ONLY near the cursor
  const gridRevealMask = useMotionTemplate`radial-gradient(340px circle at ${fastX}px ${fastY}px, black 0%, rgba(0, 0, 0, 0.35) 45%, transparent 80%)`;

  // 2. Tight primary cursor beam
  const primaryBeam = useMotionTemplate`radial-gradient(360px circle at ${fastX}px ${fastY}px, rgba(34, 211, 238, 0.14), transparent 75%)`;

  // 3. Wide trailing violet/indigo atmosphere
  const trailingAura = useMotionTemplate`radial-gradient(820px circle at ${slowX}px ${slowY}px, rgba(99, 102, 241, 0.11), rgba(168, 85, 247, 0.05) 45%, transparent 78%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#04070f]"
    >
      {/* Top Sweeping Conic Aurora Ribbon */}
      <motion.div
        animate={{
          rotate: [0, 8, -6, 0],
          scale: [1, 1.06, 0.98, 1],
          opacity: [0.45, 0.65, 0.45],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[35%] left-1/2 h-[680px] w-[1100px] -translate-x-1/2 rounded-full blur-[110px]"
        style={{
          background:
            "conic-gradient(from 195deg at 50% 50%, rgba(6,182,212,0.22) 0deg, rgba(99,102,241,0.18) 120deg, rgba(16,185,129,0.14) 240deg, rgba(6,182,212,0.22) 360deg)",
        }}
      />

      {/* Bottom Subtle Horizon Glow */}
      <div className="absolute right-0 -bottom-48 left-0 mx-auto h-[340px] w-[75%] rounded-full bg-sky-500/[0.06] blur-[130px]" />

      {/* Base Dim Architectural Dot & Line Matrix (Always faintly visible) */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: `
            radial-gradient(rgba(148, 163, 184, 0.45) 1px, transparent 1px),
            linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Cursor-Illuminated Bright Cyan Grid (Revealed dynamically as cursor moves) */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(rgba(34, 211, 238, 0.85) 1.25px, transparent 1.25px),
            linear-gradient(to right, rgba(34, 211, 238, 0.22) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34, 211, 238, 0.22) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage: gridRevealMask,
          WebkitMaskImage: gridRevealMask,
        }}
      />

      {/* Trailing Wide Ambient Aura (Slow Spring) */}
      <motion.div
        className="absolute inset-0"
        style={{ background: trailingAura }}
      />

      {/* Crisp Interactive Cursor Spotlight (Fast Spring) */}
      <motion.div
        className="absolute inset-0"
        style={{ background: primaryBeam }}
      />

      {/* Floating Ambient Light Particles */}
      {floatingParticles.map((p, i) => (
        <motion.span
          key={i}
          animate={{
            y: [0, -18, 0],
            opacity: [0.15, 0.65, 0.15],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
          }}
          className="absolute rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
        />
      ))}

      {/* Subtle SVG Film Grain Overlay (Prevents color banding & adds tactile depth) */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
