// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";

// const statusStages = [
//   "INITIALIZING WORKSPACE",
//   "LOADING ENGINEER PROFILE",
//   "MOUNTING MERN RUNTIME",
//   "READY // KODI.DEV",
// ];

// export default function PortfolioPreloader({ onComplete }) {
//   const [progress, setProgress] = useState(0);
//   const [isVisible, setIsVisible] = useState(true);

//   useEffect(() => {
//     let isMounted = true;
//     let frameId;
//     let exitTimer;

//     const startTime = performance.now();
//     const minDuration = 950; // Keeps first-load snappy (~0.95s)

//     const updateProgress = (now) => {
//       if (!isMounted) return;

//       const elapsed = now - startTime;
//       const timeRatio = Math.min(elapsed / minDuration, 1);

//       // Ease-out curve for smooth progress bar feel
//       const eased = 1 - Math.pow(1 - timeRatio, 3);
//       const nextValue = Math.min(Math.round(eased * 100), 100);

//       setProgress(nextValue);

//       if (timeRatio < 1) {
//         frameId = requestAnimationFrame(updateProgress);
//       } else {
//         setProgress(100);
//         exitTimer = setTimeout(() => {
//           if (!isMounted) return;
//           setIsVisible(false);
//           if (onComplete) onComplete();
//         }, 220);
//       }
//     };

//     frameId = requestAnimationFrame(updateProgress);

//     return () => {
//       isMounted = false;
//       cancelAnimationFrame(frameId);
//       clearTimeout(exitTimer);
//     };
//   }, [onComplete]);

//   const stageIndex = Math.min(
//     Math.floor((progress / 100) * statusStages.length),
//     statusStages.length - 1,
//   );

//   return (
//     <AnimatePresence>
//       {isVisible && (
//         <motion.div
//           key="kodi-portfolio-preloader"
//           initial={{ opacity: 1 }}
//           exit={{
//             opacity: 0,
//             y: -14,
//             filter: "blur(6px)",
//             transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
//           }}
//           className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050811] px-6 text-slate-100 select-none"
//           aria-label="Loading portfolio"
//         >
//           {/* Subtle Radial Cyan/Indigo Ambient Glow */}
//           <div className="pointer-events-none absolute inset-0 overflow-hidden">
//             <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
//           </div>

//           <div className="relative z-10 flex w-full max-w-xs flex-col items-center text-center">
//             {/* Monogram Emblem with Rotating Ring */}
//             <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
//               <motion.div
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
//                 className="absolute inset-0 rounded-full border border-transparent border-t-cyan-400/90 border-r-indigo-400/40"
//               />
//               <div className="flex h-15 w-15 items-center justify-center rounded-full border border-slate-800 bg-[#0b1020] shadow-[0_0_28px_rgba(34,211,238,0.14)]">
//                 <span className="font-mono text-lg font-bold tracking-wider text-cyan-300">
//                   KC
//                 </span>
//               </div>
//             </div>

//             {/* Name & Title */}
//             <h1 className="font-display text-sm font-bold tracking-[0.26em] text-slate-100 uppercase">
//               KODIYARASU C
//             </h1>
//             <p className="mt-1.5 font-mono text-[11px] tracking-widest text-cyan-400/80">
//               {statusStages[stageIndex]}
//             </p>

//             {/* Progress Track & Percentage */}
//             <div className="mt-6 w-full">
//               <div className="h-[2px] w-full overflow-hidden rounded-full bg-slate-800/90">
//                 <motion.div
//                   className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400"
//                   initial={{ width: "0%" }}
//                   animate={{ width: `${progress}%` }}
//                   transition={{ duration: 0.12, ease: "easeOut" }}
//                 />
//               </div>

//               <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-wider text-slate-500">
//                 <span>KODI.DEV</span>
//                 <span className="text-slate-300">{progress}%</span>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const statusStages = [
  "BOOTING WORKSPACE",
  "VERIFYING RUNTIME & ASSETS",
  "HYDRATING MERN INTERFACE",
  "SYSTEM READY // KODI.DEV",
];

export default function PortfolioPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [assetsReady, setAssetsReady] = useState(
    typeof document !== "undefined" && document.readyState === "complete",
  );

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Listen for real browser load completion
  useEffect(() => {
    if (assetsReady) return;

    const handleLoad = () => setAssetsReady(true);
    window.addEventListener("load", handleLoad, { once: true });

    // Safety fallback so slow third-party resources never trap the preloader
    const safetyTimer = setTimeout(() => setAssetsReady(true), 2400);

    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(safetyTimer);
    };
  }, [assetsReady]);

  // Smooth progress curve synced with asset readiness
  useEffect(() => {
    let isMounted = true;
    let frameId;
    let finishTimer;

    const startTime = performance.now();
    const minDuration = 850;

    const tick = (now) => {
      if (!isMounted) return;

      const elapsed = now - startTime;
      const timeProgress = Math.min(elapsed / minDuration, 1);

      // Hold smoothly around 90% until assetsReady is true, then finish to 100%
      const ceiling = assetsReady ? 1 : 0.9;
      const eased = 1 - Math.pow(1 - timeProgress, 3);
      const targetValue = Math.min(
        Math.round(eased * 100),
        Math.round(ceiling * 100),
      );

      setProgress((prev) => (targetValue > prev ? targetValue : prev));

      if (assetsReady && timeProgress >= 1) {
        setProgress(100);
        finishTimer = setTimeout(() => {
          if (!isMounted) return;
          setIsVisible(false);
          onCompleteRef.current?.();
        }, 200);
        return;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      isMounted = false;
      cancelAnimationFrame(frameId);
      clearTimeout(finishTimer);
    };
  }, [assetsReady]);

  const stageIndex = Math.min(
    Math.floor((progress / 100) * statusStages.length),
    statusStages.length - 1,
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="kodi-senior-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -16,
            filter: "blur(8px)",
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050811] px-6 text-slate-100 select-none"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Ambient Cyan & Indigo Radial Depth */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/3 -translate-y-1/3 rounded-full bg-indigo-500/10 blur-3xl" />
          </div>

          <div className="relative z-10 flex w-full max-w-xs flex-col items-center text-center">
            {/* Orbital Ring + Monogram Core */}
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-slate-800/90"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/25 bg-[#0a1020] shadow-[0_0_32px_rgba(34,211,238,0.16)]"
              >
                <span className="font-mono text-lg font-bold tracking-widest text-cyan-300">
                  KC
                </span>
              </motion.div>
            </div>

            {/* Identity & Live Stage Readout */}
            <p className="font-mono text-[10px] tracking-[0.28em] text-slate-400 uppercase">
              KODIYARASU C
            </p>
            <p className="mt-1.5 min-h-[1rem] font-mono text-[11px] tracking-[0.14em] text-cyan-300/90 uppercase">
              {statusStages[stageIndex]}
            </p>

            {/* Hairline Progress Bar & Metrics */}
            <div className="mt-6 w-full">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.12, ease: "easeOut" }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-slate-500">
                <span className="tabular-nums text-slate-300">{progress}%</span>
                <span>KC // SYSTEM</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
