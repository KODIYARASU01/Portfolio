// import { useEffect, useRef, useState } from "react";
// import {
//   AnimatePresence,
//   motion,
//   useMotionValue,
//   useSpring,
//   useTransform,
// } from "framer-motion";
// import {
//   ArrowDownToLine,
//   ArrowUpRight,
//   Github,
//   Linkedin,
//   Sparkles,
// } from "lucide-react";
// import { portfolioData } from "../../data/portfolioData";
// import { fadeUpSmooth, smoothEase, staggerContainer } from "../../utils/motion";

// export default function HeroSection() {
//   const heroRef = useRef(null);
//   const [roleIdx, setRoleIdx] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setRoleIdx((prev) => (prev + 1) % portfolioData.hero.roles.length);
//     }, 3200);
//     return () => clearInterval(timer);
//   }, []);

//   const normX = useMotionValue(0);
//   const normY = useMotionValue(0);
//   const smoothNormX = useSpring(normX, { stiffness: 90, damping: 22 });
//   const smoothNormY = useSpring(normY, { stiffness: 90, damping: 22 });

//   const cardRotateY = useTransform(smoothNormX, [-0.5, 0.5], [-5, 5]);
//   const cardRotateX = useTransform(smoothNormY, [-0.5, 0.5], [5, -5]);

//   const handleMouseMove = (e) => {
//     if (!heroRef.current) return;
//     const rect = heroRef.current.getBoundingClientRect();
//     normX.set((e.clientX - rect.left) / rect.width - 0.5);
//     normY.set((e.clientY - rect.top) / rect.height - 0.5);
//   };

//   const handleMouseLeave = () => {
//     normX.set(0);
//     normY.set(0);
//   };

//   const activeRole = portfolioData.hero.roles[roleIdx];

//   return (
//     <section
//       ref={heroRef}
//       id="home"
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//       className="relative z-10 flex min-h-screen flex-col justify-center overflow-hidden px-4 pt-28 pb-14 sm:px-6 lg:px-8"
//     >
//       <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.95fr]">
//         {/* Left Column */}
//         <motion.div
//           variants={staggerContainer}
//           initial="hidden"
//           animate="visible"
//         >
//           <motion.div
//             variants={fadeUpSmooth}
//             className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3.5 py-1.5 font-mono text-xs text-cyan-200 backdrop-blur-sm"
//           >
//             <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
//             {portfolioData.availability}
//           </motion.div>

//           <motion.p
//             variants={fadeUpSmooth}
//             className="mb-1 text-base font-medium text-slate-400"
//           >
//             Hello, I&apos;m
//           </motion.p>

//           <motion.h1
//             variants={fadeUpSmooth}
//             className="font-display mb-3 bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-5xl leading-[1.05] font-extrabold tracking-tight text-transparent sm:text-6xl"
//           >
//             {portfolioData.firstName}
//           </motion.h1>

//           {/* Smooth Continuous Role Switcher */}
//           <motion.div
//             variants={fadeUpSmooth}
//             className="mb-6 flex min-h-[5.4rem] flex-col justify-center sm:min-h-[6.2rem]"
//           >
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={activeRole.bottom}
//                 initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
//                 animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//                 exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
//                 transition={{ duration: 0.45, ease: smoothEase }}
//                 className="flex flex-col leading-[1.06]"
//               >
//                 <span className="text-2xl font-light tracking-[0.16em] text-slate-300 sm:text-4xl">
//                   {activeRole.top}
//                 </span>
//                 <span className="font-display flex items-center gap-2.5 text-3xl font-black tracking-[0.05em] text-white sm:text-5xl">
//                   {activeRole.bottom}
//                   <motion.span
//                     className="inline-block h-8 w-[3px] rounded-full bg-cyan-400"
//                     animate={{ opacity: [1, 0, 1] }}
//                     transition={{ duration: 0.9, repeat: Infinity }}
//                   />
//                 </span>
//               </motion.div>
//             </AnimatePresence>
//           </motion.div>

//           <motion.p
//             variants={fadeUpSmooth}
//             className="mb-7 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
//           >
//             {portfolioData.hero.description}
//           </motion.p>

//           {/* Quick Resume Metrics Strip */}
//           <motion.div
//             variants={fadeUpSmooth}
//             className="mb-8 grid max-w-lg grid-cols-3 gap-3"
//           >
//             {portfolioData.hero.stats.map((stat) => (
//               <div
//                 key={stat.label}
//                 className="rounded-xl border border-white/[0.08] bg-[#0b1120]/80 px-3.5 py-2.5 backdrop-blur-sm"
//               >
//                 <p className="font-display text-base font-extrabold text-cyan-300 sm:text-lg">
//                   {stat.value}
//                 </p>
//                 <p className="text-[11px] text-slate-400">{stat.label}</p>
//               </div>
//             ))}
//           </motion.div>

//           {/* Action Buttons */}
//           <motion.div
//             variants={fadeUpSmooth}
//             className="mb-8 flex flex-wrap items-center gap-3.5"
//           >
//             <a
//               href="#projects"
//               className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_8px_24px_rgba(6,182,212,0.28)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(6,182,212,0.42)]"
//             >
//               Explore Projects
//               <ArrowUpRight className="h-4 w-4" />
//             </a>

//             <a
//               href="#contact"
//               className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0b1120]/90 px-5 py-3 text-sm font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-slate-900"
//             >
//               Let&apos;s Talk
//               <ArrowUpRight className="h-4 w-4" />
//             </a>

//             <a
//               href={portfolioData.resumePath}
//               target="_blank"
//               rel="noreferrer"
//               className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-transparent px-4 py-3 text-sm font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-violet-300"
//             >
//               Download Resume
//               <ArrowDownToLine className="h-4 w-4" />
//             </a>
//           </motion.div>

//           {/* Socials */}
//           <motion.div
//             variants={fadeUpSmooth}
//             className="flex items-center gap-3.5"
//           >
//             <span className="text-[11px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
//               Find me on
//             </span>
//             <a
//               href={portfolioData.socials.github}
//               target="_blank"
//               rel="noreferrer"
//               aria-label="GitHub"
//               className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0b1120]/80 text-slate-400 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:text-cyan-300"
//             >
//               <Github className="h-5 w-5" />
//             </a>
//             <a
//               href={portfolioData.socials.linkedin}
//               target="_blank"
//               rel="noreferrer"
//               aria-label="LinkedIn"
//               className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0b1120]/80 text-slate-400 transition duration-200 hover:-translate-y-0.5 hover:border-violet-400/45 hover:text-violet-300"
//             >
//               <Linkedin className="h-5 w-5" />
//             </a>
//           </motion.div>
//         </motion.div>

//         {/* Right Column: Interactive Glass Terminal Card */}
//         <motion.div
//           style={{ perspective: 1100 }}
//           initial={{ opacity: 0, y: 30, scale: 0.96 }}
//           animate={{ opacity: 1, y: 0, scale: 1 }}
//           transition={{ duration: 0.85, delay: 0.2, ease: smoothEase }}
//           className="relative"
//         >
//           <div className="pointer-events-none absolute inset-6 rounded-3xl bg-gradient-to-tr from-cyan-500/15 via-transparent to-violet-500/15 blur-3xl" />

//           <motion.div
//             style={{
//               rotateX: cardRotateX,
//               rotateY: cardRotateY,
//               transformStyle: "preserve-3d",
//             }}
//             animate={{ y: [0, -7, 0] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//             className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0d1426]/95 to-[#080d1a]/95 shadow-[0_26px_75px_rgba(2,6,23,0.85)] backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/35"
//           >
//             {/* Window Header */}
//             <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-5 py-3.5">
//               <div className="flex items-center gap-2">
//                 <span className="h-3 w-3 rounded-full bg-rose-500/90" />
//                 <span className="h-3 w-3 rounded-full bg-amber-400/90" />
//                 <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
//               </div>
//               <span className="font-mono text-xs text-slate-500">
//                 {portfolioData.email}
//               </span>
//             </div>

//             {/* Identity */}
//             <div className="flex items-center gap-4 px-5 pt-5 pb-4">
//               <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 bg-gradient-to-br from-cyan-400/15 to-violet-500/15 font-mono text-lg font-bold text-cyan-300 shadow-[0_0_24px_rgba(6,182,212,0.16)]">
//                 {/* {portfolioData.initials} */}
//                 <img
//                   src={portfolioData?.logo}
//                   alt=""
//                   className="object-contain rounded-full"
//                 />
//               </div>
//               <div>
//                 <h2 className="font-display text-lg font-bold text-white">
//                   {portfolioData.fullName}
//                 </h2>
//                 <p className="text-sm text-slate-400">
//                   {portfolioData.roleTitle}
//                 </p>
//                 <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300">
//                   <Sparkles className="h-3.5 w-3.5" />
//                   {portfolioData.tagline}
//                 </span>
//               </div>
//             </div>

//             {/* Code Terminal */}
//             <div className="mx-4 mb-4 rounded-2xl border border-white/[0.07] bg-[#050811]/90 p-4 font-mono text-xs sm:text-[13px]">
//               <div className="mb-3 flex items-center gap-2 border-b border-white/[0.06] pb-2.5 text-slate-400">
//                 <span className="font-bold text-cyan-400">$</span>
//                 <span>cat engineer.profile.json</span>
//                 <motion.span
//                   className="inline-block h-3.5 w-2 bg-cyan-400"
//                   animate={{ opacity: [1, 0, 1] }}
//                   transition={{ duration: 0.9, repeat: Infinity }}
//                 />
//               </div>

//               <div className="space-y-1 leading-relaxed">
//                 <div className="text-slate-500">{"{"}</div>
//                 {portfolioData.hero.aboutJson.map((line, i) => (
//                   <div key={line.key} className="pl-4">
//                     <span className="mr-1.5 text-slate-400">{line.key}:</span>
//                     <span
//                       className={
//                         line.tone === "cyan"
//                           ? "text-cyan-300"
//                           : line.tone === "violet"
//                             ? "text-violet-300"
//                             : "text-emerald-400"
//                       }
//                     >
//                       {line.value}
//                     </span>
//                     <span className="text-slate-500">
//                       {i < portfolioData.hero.aboutJson.length - 1 ? "," : ""}
//                     </span>
//                   </div>
//                 ))}
//                 <div className="text-slate-500">{"}"}</div>
//               </div>
//             </div>

//             {/* Skill Badges */}
//             <div className="flex flex-wrap gap-2 px-4 pb-5">
//               {portfolioData.hero.pills.map((pill) => (
//                 <span
//                   key={pill}
//                   className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300 transition duration-200 hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-200"
//                 >
//                   {pill}
//                 </span>
//               ))}
//             </div>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  InstagramIcon,
  Linkedin,
  LinkedinIcon,
  Sparkles,
  Terminal,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { fadeUpSmooth, smoothEase, staggerContainer } from "../../utils/motion";

export default function HeroSection() {
  const heroRef = useRef(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % portfolioData.hero.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Normalized cursor coordinates (-0.5 to 0.5) for 3D tilt
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothNormX = useSpring(normX, { stiffness: 110, damping: 24 });
  const smoothNormY = useSpring(normY, { stiffness: 110, damping: 24 });

  const cardRotateY = useTransform(smoothNormX, [-0.5, 0.5], [-6, 6]);
  const cardRotateX = useTransform(smoothNormY, [-0.5, 0.5], [6, -6]);

  // Specular glare coordinates (0% to 100%) across the 3D card
  const glareX = useTransform(smoothNormX, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(smoothNormY, [-0.5, 0.5], [0, 100]);
  const cardGlare = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(34, 211, 238, 0.14), transparent 70%)`;

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    normX.set((e.clientX - rect.left) / rect.width - 0.5);
    normY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  const handleCopyEmail = () => {
    if (!portfolioData.email) return;
    navigator.clipboard?.writeText(portfolioData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // const activeRole = portfolioData.hero.roles[roleIdx];
  const mernRoles = [
    { top: "Senior Full Stack", bottom: "MERN Developer" },
    { top: "Multi-Tenant SaaS &", bottom: "CRM Architect" },
    { top: "React · Node · Express ·", bottom: "MongoDB Engineer" },
    { top: "RBAC · Razorpay &", bottom: "Linux VPS Builder" },
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [isRoleVisible, setIsRoleVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsRoleVisible(false);

      const showTimer = setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % mernRoles.length);
        setIsRoleVisible(true);
      }, 200);

      return () => clearTimeout(showTimer);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const activeRole = mernRoles[roleIndex];
  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative z-10 flex min-h-screen flex-col justify-start overflow-hidden px-4 pt-4 pb-0 sm:px-6  lg:px-8 lg:pt-8"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
        {/* Left Column: Value Proposition & CTAs */}
        {/* Left Column: Value Proposition & CTAs */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex w-full max-w-xl flex-col items-start"
        >
          {/* Availability Pill */}
          <motion.div
            variants={fadeUpSmooth}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-[#0b1120]/80 px-3.5 py-1.5 font-mono text-xs text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.12)] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </span>
            <span>{portfolioData.availability}</span>
          </motion.div>

          {/* Greeting & Name */}
          <motion.p
            variants={fadeUpSmooth}
            className="mb-1.5 font-mono text-sm font-medium tracking-wide text-slate-400 sm:text-base"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeUpSmooth}
            className="font-display mb-3 bg-gradient-to-r from-white via-cyan-200 to-violet-300 bg-clip-text text-4xl leading-[1.06] font-extrabold tracking-tight text-transparent sm:text-6xl lg:text-[4rem]"
          >
            {portfolioData.firstName}
          </motion.h1>

          {/* Animated Dual-Line Role Switcher */}
          {/* <motion.div
            variants={fadeUpSmooth}
            className="mb-0 flex  w-full flex-col justify-center "
          >
            <AnimatePresence mode="wait" initial={false}>
            
              <motion.div
                variants={fadeUpSmooth}
                className="mb-1 flex min-h-[2.75rem] w-full items-center sm:min-h-[2.5rem]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${activeRole.top}-${activeRole.bottom}`}
                    initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                    transition={{ duration: 0.4, ease: smoothEase }}
                    className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 sm:gap-x-3"
                  >
                    <span className="text-lg font-light tracking-[0.12em] whitespace-nowrap text-slate-300 uppercase sm:text-2xl lg:text-[1.85rem]">
                      {activeRole.top}
                    </span>

                    <span className="font-display inline-flex items-center gap-2 text-xl font-black tracking-[0.03em] whitespace-nowrap sm:text-3xl lg:text-[2.25rem]">
                      <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                        {activeRole.bottom}
                      </span>
                      <motion.span
                        className="inline-block h-5 w-[3px] shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] sm:h-7"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.9, repeat: Infinity }}
                      />
                    </span>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </motion.div> */}
          {/* Single Role Title — Smooth Shimmer & Glow Animation */}
          <motion.div
            variants={fadeUpSmooth}
            className="mb-1 flex min-h-[1.5rem] w-full items-center sm:min-h-[1.75rem]"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-3"
            >
              {/* Top / Prefix Word */}
              {/* <span className="text-sm font-light tracking-[0.18em] text-slate-300 uppercase sm:text-xl lg:text-[1.7rem]">
                Senior
              </span> */}

              {/* Main Animated Gradient Title */}
              <span className="font-display inline-flex items-center gap-2.5 text-2xl font-black tracking-[0.02em] sm:text-3xl lg:text-[2.25rem]">
                <motion.span
                  animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="bg-[linear-gradient(110deg,#67e8f9,45%,#e0f2fe,55%,#818cf8)] bg-[length:200%_100%] bg-clip-text text-transparent"
                >
                  MERN Stack Developer
                </motion.span>

                {/* Smooth Pulsing Accent Bar */}
                <motion.span
                  className="inline-block h-5 w-[3px] shrink-0 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee] sm:h-7"
                  animate={{ opacity: [1, 0.25, 1], scaleY: [1, 0.85, 1] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </span>
            </motion.div>
          </motion.div>
          {/* Bio Summary */}
          <motion.p
            layout="position"
            transition={{ duration: 0.35, ease: smoothEase }}
            variants={fadeUpSmooth}
            className="mb-6 w-full text-sm leading-relaxed text-slate-400 sm:text-base"
          >
            {portfolioData.hero.description}
          </motion.p>

          {/* Aligned Resume Metrics Row */}
          <motion.div
            layout="position"
            transition={{ duration: 0.35, ease: smoothEase }}
            variants={fadeUpSmooth}
            className="mb-7 grid w-full grid-cols-3 gap-2.5 sm:gap-3.5"
          >
            {portfolioData.hero.stats.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b1120]/75 px-3 py-3 backdrop-blur-md transition-colors duration-200 hover:border-cyan-400/35 sm:px-4"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <p className="font-display bg-gradient-to-r from-cyan-300 to-sky-200 bg-clip-text text-lg font-extrabold text-transparent sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-slate-400 sm:text-xs">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Aligned Action Buttons Row */}
          <motion.div
            layout="position"
            transition={{ duration: 0.35, ease: smoothEase }}
            variants={fadeUpSmooth}
            className="mb-7 sm:grid-cols-3 w-full flex-col gap-3 grid grid-cols-2 sm:items-center"
          >
            {/* Primary Shimmer CTA */}
            <motion.a
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 26 }}
              href="#projects"
              className="group/cta relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-5 text-sm font-bold whitespace-nowrap text-slate-950 shadow-[0_8px_25px_rgba(6,182,212,0.3)] transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(6,182,212,0.5)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-in-out group-hover/cta:translate-x-full" />
              <span>Explore Projects</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 26 }}
              href="#contact"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/12 bg-[#0b1120]/85 px-5 text-sm font-semibold whitespace-nowrap text-slate-100 backdrop-blur-md transition-colors duration-200 hover:border-cyan-400/45 hover:bg-slate-900/90"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-300" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 26 }}
              href={portfolioData.resumePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex col-span-2 sm:col-span-1 h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 text-sm font-medium whitespace-nowrap text-slate-300 transition-colors duration-200 hover:border-violet-400/45 hover:bg-violet-500/10 hover:text-violet-200"
            >
              <span>Download Resume</span>
              <ArrowDownToLine className="h-4 w-4 shrink-0" />
            </motion.a>
          </motion.div>

          {/* Aligned Social Row */}
          <motion.div
            layout="position"
            transition={{ duration: 0.35, ease: smoothEase }}
            variants={fadeUpSmooth}
            className="flex w-full items-center gap-3"
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] whitespace-nowrap text-slate-500 uppercase">
              Connect
            </span>
            <div className="h-px w-6 bg-white/10" />
            <div className="flex items-center gap-2.5">
              <motion.a
                whileHover={{ y: -2, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                href={portfolioData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0b1120]/80 text-slate-400 transition-colors duration-200 hover:border-cyan-400/45 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0b1120]/80 text-slate-400 transition-colors duration-200 hover:border-violet-400/45 hover:text-violet-300"
              >
                <LinkedinIcon className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                href={portfolioData.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0b1120]/80 text-slate-400 transition-colors duration-200 hover:border-pink-400/45 hover:text-pink-300"
              >
                <InstagramIcon className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: 3D Interactive Glass Profile Terminal */}
        <motion.div
          style={{ perspective: 1200 }}
          initial={{ opacity: 0, y: 32, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: smoothEase }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          {/* Ambient Backlight Glow */}
          <div className="pointer-events-none absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-cyan-500/20 via-sky-500/5 to-violet-500/20 blur-2xl" />

          <motion.div
            style={{
              rotateX: cardRotateX,
              rotateY: cardRotateY,
              transformStyle: "preserve-3d",
            }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="group/card relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#0e1629]/95 to-[#070b16]/95 shadow-[0_28px_80px_rgba(2,6,23,0.9)] backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/40"
          >
            {/* Dynamic Cursor Specular Glare */}
            <motion.div
              className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
              style={{ background: cardGlare }}
            />

            {/* Top Glass Edge Highlight */}
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent" />

            {/* Window Header with Quick Email Copy */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/90 sm:h-3 sm:w-3" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90 sm:h-3 sm:w-3" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90 sm:h-3 sm:w-3" />
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-400 transition-colors hover:border-cyan-400/35 hover:text-cyan-300 sm:text-xs"
              >
                <span className="max-w-[165px] truncate sm:max-w-none">
                  {portfolioData.email}
                </span>
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3 opacity-70" />
                )}
              </button>
            </div>

            {/* Identity Header */}
            <div className="relative z-10 flex items-center gap-4 px-5 pt-5 pb-4">
              {/* Avatar with Rotating Conic Halo */}
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -inset-[2px] rounded-full bg-gradient-to-tr from-cyan-400 via-transparent to-violet-500 opacity-80"
                />
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 border-[#0b1120] bg-gradient-to-br from-cyan-400/15 to-violet-500/15 font-mono text-lg font-bold text-cyan-300">
                  {portfolioData?.logo ? (
                    <img
                      src={portfolioData.logo}
                      alt={portfolioData.fullName}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    portfolioData.initials
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <h2 className="font-display truncate text-base font-bold text-white sm:text-lg">
                  {portfolioData.fullName}
                </h2>
                <p className="truncate text-xs text-slate-400 sm:text-sm">
                  {portfolioData.roleTitle}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-cyan-400/10 px-2 py-0.5 text-[11px] font-medium text-cyan-300 sm:text-xs">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span className="truncate">{portfolioData.tagline}</span>
                </span>
              </div>
            </div>

            {/* Code Terminal Body */}
            <div className="relative z-10 mx-4 mb-4 rounded-2xl border border-white/[0.07] bg-[#04070f]/90 p-3.5 font-mono text-[11px] shadow-inner sm:p-4 sm:text-[13px]">
              <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.06] pb-2 text-slate-400">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  <span>engineer.profile.json</span>
                </div>
                <span className="text-[10px] text-slate-500">JSON</span>
              </div>

              <div className="space-y-1 overflow-x-auto leading-relaxed">
                <div className="text-slate-500">{"{"}</div>
                {portfolioData.hero.aboutJson.map((line, i) => (
                  <motion.div
                    key={line.key}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + i * 0.08, duration: 0.4 }}
                    className="pl-3 whitespace-nowrap sm:pl-4"
                  >
                    <span className="mr-1.5 text-slate-400">{line.key}:</span>
                    <span
                      className={
                        line.tone === "cyan"
                          ? "text-cyan-300"
                          : line.tone === "violet"
                            ? "text-violet-300"
                            : "text-emerald-400"
                      }
                    >
                      {line.value}
                    </span>
                    <span className="text-slate-500">
                      {i < portfolioData.hero.aboutJson.length - 1 ? "," : ""}
                    </span>
                  </motion.div>
                ))}
                <div className="flex items-center gap-1.5 text-slate-500">
                  <span>{"}"}</span>
                  <motion.span
                    className="inline-block h-3.5 w-1.5 bg-cyan-400"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  />
                </div>
              </div>
            </div>

            {/* Skill Badges */}
            <div className="relative z-10 flex flex-wrap gap-1.5 px-4 pb-4 sm:gap-2">
              {portfolioData.hero.pills.map((pill) => (
                <motion.span
                  key={pill}
                  whileHover={{ y: -2, scale: 1.03 }}
                  className="cursor-default rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-200 sm:text-xs"
                >
                  {pill}
                </motion.span>
              ))}
            </div>

            {/* IDE Status Footer */}
            <div className="relative z-10 flex items-center justify-between border-t border-white/[0.06] bg-white/[0.015] px-4 py-2 font-mono text-[10px] text-slate-500 sm:px-5">
              <span className="flex items-center gap-1.5 text-emerald-400/90">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                status: active
              </span>
              <span>UTF-8 • React / Motion</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
      {/* Bottom Mouse Scroll Jump Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6, ease: smoothEase }}
        className="mt-5 flex justify-center lg:absolute lg:bottom-20 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
      >
        <motion.a
          href="#about"
          aria-label="Scroll down to explore"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="group flex flex-col items-center gap-2 text-slate-400 transition-colors duration-200 hover:text-cyan-300"
        >
          {/* Mouse Capsule */}
          <div className="relative flex h-10 w-6 justify-center rounded-full border border-white/15 bg-[#0b1120]/80 p-1.5 shadow-[0_0_20px_rgba(34,211,238,0.12)] backdrop-blur-md transition-colors duration-200 group-hover:border-cyan-400/50 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.28)]">
            {/* Animated Scroll Wheel Dot */}
            <motion.span
              animate={{
                y: [0, 12, 0],
                opacity: [1, 0.25, 1],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-2 w-1 rounded-full bg-gradient-to-b from-cyan-300 to-sky-400 shadow-[0_0_8px_#22d3ee]"
            />
          </div>

          {/* Subtle Label */}
          <span className="font-mono text-[10px] font-medium tracking-[0.22em] text-slate-500 uppercase transition-colors duration-200 group-hover:text-cyan-300">
            Scroll
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
