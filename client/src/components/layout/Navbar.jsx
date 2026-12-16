// import { useEffect, useRef, useState } from "react";
// import {
//   motion,
//   useMotionTemplate,
//   useMotionValue,
//   useScroll,
//   useSpring,
// } from "framer-motion";
// import {
//   ArrowUpRight,
//   Code2,
//   FolderKanban,
//   Github,
//   Home,
//   Mail,
//   Sparkles,
//   Terminal,
//   User,
// } from "lucide-react";
// import { portfolioData } from "../../data/portfolioData";
// import { smoothEase } from "../../utils/motion";

// const navItems = [
//   { id: "about", label: "About", href: "#about", icon: User },
//   { id: "skills", label: "Skills", href: "#skills", icon: Code2 },
//   { id: "projects", label: "Projects", href: "#projects", icon: FolderKanban },
//   { id: "contact", label: "Contact", href: "#contact", icon: Mail },
// ];

// const mobileDockItems = [
//   { id: "home", label: "Home", href: "#home", icon: Home },
//   ...navItems,
// ];

// export default function Navbar({ onOpenHireModal }) {
//   const [activeSection, setActiveSection] = useState("home");
//   const [isMobileDockVisible, setIsMobileDockVisible] = useState(true);
//   const scrollStopTimerRef = useRef(null);

//   // Mouse spotlight coordinates for desktop navbar
//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);

//   const { scrollYProgress } = useScroll();
//   const scaleX = useSpring(scrollYProgress, {
//     stiffness: 140,
//     damping: 30,
//     restDelta: 0.001,
//   });

//   // Hide mobile bottom dock while scrolling, reveal smoothly once scroll stops
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsMobileDockVisible(false);

//       if (scrollStopTimerRef.current) {
//         clearTimeout(scrollStopTimerRef.current);
//       }

//       scrollStopTimerRef.current = setTimeout(() => {
//         setIsMobileDockVisible(true);
//       }, 220);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//       if (scrollStopTimerRef.current) {
//         clearTimeout(scrollStopTimerRef.current);
//       }
//     };
//   }, []);

//   // Track active section via IntersectionObserver
//   useEffect(() => {
//     const sectionIds = ["home", ...navItems.map((item) => item.id)];
//     const sections = sectionIds
//       .map((id) => document.getElementById(id))
//       .filter(Boolean);

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       { rootMargin: "-35% 0px -50% 0px" },
//     );

//     sections.forEach((sec) => observer.observe(sec));
//     return () => observer.disconnect();
//   }, []);

//   function handleMouseMove({ currentTarget, clientX, clientY }) {
//     const { left, top } = currentTarget.getBoundingClientRect();
//     mouseX.set(clientX - left);
//     mouseY.set(clientY - top);
//   }

//   return (
//     <>
//       {/* Top Glowing Scroll Progress Bar */}
//       <motion.div
//         style={{ scaleX }}
//         className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
//       />

//       {/* Desktop Top Header (Non-Sticky — Scrolls Naturally With Page) */}
//       <motion.header
//         initial={{ y: -24, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.65, ease: smoothEase }}
//         className="relative z-40 hidden px-4 pt-5 md:block"
//       >
//         <nav
//           onMouseMove={handleMouseMove}
//           className="group/nav relative mx-auto flex max-w-5xl items-center justify-between overflow-hidden rounded-full border border-white/12 bg-[#0b1120]/75 px-5 py-3 shadow-[0_14px_40px_rgba(2,6,23,0.65)] backdrop-blur-xl transition-colors duration-300 hover:border-white/20"
//         >
//           {/* Interactive Cursor Spotlight Glow */}
//           <motion.div
//             className="pointer-events-none absolute -inset-px rounded-full opacity-0 transition-opacity duration-300 group-hover/nav:opacity-100"
//             style={{
//               background: useMotionTemplate`
//                 radial-gradient(
//                   320px circle at ${mouseX}px ${mouseY}px,
//                   rgba(34, 211, 238, 0.14),
//                   transparent 80%
//                 )
//               `,
//             }}
//           />

//           {/* Top Subtle Glass Highlight */}
//           <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent" />

//           {/* Brand + Live Status */}
//           <div className="relative z-10 flex items-center gap-3">
//             <a href="#home" className="group flex items-center gap-2.5">
//               <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-violet-500/10 text-cyan-300 shadow-inner transition-all duration-300 group-hover:rotate-6 group-hover:scale-105 group-hover:border-cyan-400">
//                 <Terminal className="h-4 w-4" />
//               </span>
//               <span className="font-mono text-sm font-bold tracking-tight text-white">
//                 {portfolioData.brandLogo}
//               </span>
//             </a>

//             {/* Available Status Badge */}
//             <div className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 lg:flex">
//               <span className="relative flex h-2 w-2">
//                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
//                 <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
//               </span>
//               <span className="text-[11px] font-medium text-emerald-300">
//                 Available
//               </span>
//             </div>
//           </div>

//           {/* Desktop Center Navigation Links */}
//           <div className="relative z-10 flex items-center gap-1 p-1">
//             {navItems.map((item) => {
//               const isActive = activeSection === item.id;
//               return (
//                 <a
//                   key={item.id}
//                   href={item.href}
//                   className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
//                     isActive
//                       ? "text-white"
//                       : "text-slate-400 hover:text-slate-100"
//                   }`}
//                 >
//                   {isActive && (
//                     <motion.span
//                       layoutId="activeDesktopNav"
//                       transition={{
//                         type: "spring",
//                         stiffness: 380,
//                         damping: 32,
//                       }}
//                       className="absolute inset-0 -z-10 rounded-full border border-cyan-400/30 bg-gradient-to-b from-cyan-400/20 to-sky-500/10 shadow-[0_0_15px_rgba(34,211,238,0.18)]"
//                     >
//                       <span className="absolute inset-x-2 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
//                     </motion.span>
//                   )}
//                   {item.label}
//                 </a>
//               );
//             })}
//           </div>

//           {/* Right Controls */}
//           <div className="relative z-10 flex items-center gap-2.5">
//             <motion.a
//               whileHover={{ scale: 1.06, rotate: 4 }}
//               whileTap={{ scale: 0.95 }}
//               href={portfolioData.socials.github}
//               target="_blank"
//               rel="noreferrer"
//               aria-label="GitHub"
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
//             >
//               <Github className="h-4 w-4" />
//             </motion.a>

//             {/* Shimmering CTA Button */}
//             <motion.button
//               type="button"
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.97 }}
//               onClick={onOpenHireModal}
//               className="group/btn relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-4 py-2 text-xs font-bold text-slate-950 shadow-[0_4px_20px_rgba(6,182,212,0.35)] transition-shadow hover:shadow-[0_6px_28px_rgba(6,182,212,0.55)]"
//             >
//               <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-in-out group-hover/btn:translate-x-full" />
//               <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:rotate-12" />
//               <span>Let&apos;s Talk</span>
//               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
//             </motion.button>
//           </div>
//         </nav>
//       </motion.header>

//       {/* Mobile Bottom Floating Dock (No Top Nav — Auto-Hides While Scrolling, Appears When Scroll Stops) */}
//       <motion.nav
//         aria-label="Mobile bottom navigation"
//         initial={{ y: 80, opacity: 0 }}
//         animate={{
//           y: isMobileDockVisible ? 0 : 96,
//           opacity: isMobileDockVisible ? 1 : 0,
//         }}
//         transition={{
//           type: "spring",
//           stiffness: 360,
//           damping: 30,
//         }}
//         style={{ pointerEvents: isMobileDockVisible ? "auto" : "none" }}
//         className="fixed right-0 bottom-0 left-0 z-50 mx-auto max-w-screen md:hidden"
//       >
//         <div className="relative flex items-center justify-between gap-1 overflow-hidden  rounded-t-2xl border border-white/15 bg-[#070b14]/92 px-2 py-3 shadow-[0_18px_45px_rgba(2,6,23,0.92)] backdrop-blur-2xl">
//           {/* Top Cyan Glass Accent */}
//           <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

//           {mobileDockItems.map((item) => {
//             const Icon = item.icon;
//             const isActive = activeSection === item.id;

//             return (
//               <a
//                 key={item.id}
//                 href={item.href}
//                 onClick={() => setActiveSection(item.id)}
//                 className={`relative flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-semibold transition-colors duration-200 ${
//                   isActive
//                     ? "text-cyan-300"
//                     : "text-slate-400 hover:text-slate-100"
//                 }`}
//               >
//                 {isActive && (
//                   <motion.span
//                     layoutId="activeMobileDockPill"
//                     transition={{
//                       type: "spring",
//                       stiffness: 400,
//                       damping: 30,
//                     }}
//                     className="absolute inset-0 -z-10 rounded-md border border-cyan-400/30 bg-gradient-to-b from-cyan-400/20 to-sky-500/10 shadow-[0_0_16px_rgba(34,211,238,0.2)]"
//                   />
//                 )}
//                 <Icon
//                   className={`h-4 w-4 transition-transform duration-200 ${
//                     isActive ? "scale-110 text-cyan-300" : ""
//                   }`}
//                 />
//                 <span className="leading-none">{item.label}</span>
//               </a>
//             );
//           })}

//           {/* Quick Hire Action Button on Right Edge of Dock */}
//           <motion.button
//             type="button"
//             whileTap={{ scale: 0.92 }}
//             onClick={onOpenHireModal}
//             aria-label="Hire Me"
//             className="ml-1 flex shrink-0 flex-col items-center justify-center gap-1 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-400 to-indigo-400 px-3 py-1.5 text-[10px] font-bold text-slate-950 shadow-[0_4px_16px_rgba(6,182,212,0.35)]"
//           >
//             <Sparkles className="h-4 w-4" />
//             <span className="leading-none">Hire</span>
//           </motion.button>
//         </div>
//       </motion.nav>
//     </>
//   );
// }

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  FolderKanban,
  Github,
  Home,
  Mail,
  Sparkles,
  Terminal,
  User,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { smoothEase } from "../../utils/motion";

const navItems = [
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "skills", label: "Skills", href: "#skills", icon: Code2 },
  { id: "projects", label: "Projects", href: "#projects", icon: FolderKanban },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

const mobileDockItems = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  ...navItems,
];

const SCROLL_THRESHOLD = 40;
const SCROLL_IDLE_MS = 240;

export default function Navbar({ onOpenHireModal }) {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileDockVisible, setIsMobileDockVisible] = useState(false);

  const scrollStopTimerRef = useRef(null);
  const lastScrollYRef = useRef(0);

  // Mouse spotlight coordinates for desktop navbar
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  });

  // Mobile bottom nav:
  // - Hidden at initial top of page (scrollY < SCROLL_THRESHOLD)
  // - Hidden while actively scrolling
  // - Smoothly appears once scrolling stops below SCROLL_THRESHOLD
  useEffect(() => {
    const syncInitialPosition = () => {
      const currentY = window.scrollY || 0;
      lastScrollYRef.current = currentY;
      setIsMobileDockVisible(currentY >= SCROLL_THRESHOLD);
    };

    syncInitialPosition();

    const handleScroll = () => {
      const currentY = window.scrollY || 0;
      lastScrollYRef.current = currentY;

      // Always hide while actively scrolling
      setIsMobileDockVisible(false);

      if (scrollStopTimerRef.current) {
        clearTimeout(scrollStopTimerRef.current);
      }

      // Only reveal after scrolling stops if user has scrolled below the top hero start
      if (currentY >= SCROLL_THRESHOLD) {
        scrollStopTimerRef.current = setTimeout(() => {
          if ((window.scrollY || 0) >= SCROLL_THRESHOLD) {
            setIsMobileDockVisible(true);
          }
        }, SCROLL_IDLE_MS);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollStopTimerRef.current) {
        clearTimeout(scrollStopTimerRef.current);
      }
    };
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((item) => item.id)];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setIstTime("IST");
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);
  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <>
      {/* Top Glowing Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
      />

      {/* Mobile Top Header (Real-Time Developer Bar — Present at Top of Page) */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: smoothEase }}
        className="relative z-40 px-0 pt-0 sm:px-4 sm:pt-3 md:hidden"
      >
        <div className="relative mx-auto flex max-w-5xl items-center justify-between overflow-hidden rounded-none border-b border-white/12 bg-[#070b14]/90 px-4 py-3 shadow-[0_14px_36px_rgba(2,6,23,0.8)] backdrop-blur-2xl sm:rounded-full sm:border">
          {/* Continuous Animated Top Laser Highlight */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-100%", "200%"] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
          />

          {/* Subtle Ambient Radial Glow Behind Brand */}
          <div className="pointer-events-none absolute -left-8 h-16 w-32 rounded-full bg-cyan-500/15 blur-xl" />

          {/* Left: Brand Logo + Live IST Status */}
          <a
            href="#home"
            className="group relative z-10 flex items-center gap-2.5"
          >
            <motion.span
              whileTap={{ scale: 0.92, rotate: -6 }}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-cyan-400/20 to-violet-500/15 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.18)]"
            >
              <Terminal className="h-4 w-4" />
              {/* Live Online Dot on Corner of Brand Badge */}
              <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-[#070b14] bg-emerald-400" />
              </span>
            </motion.span>

            <div className="flex flex-col">
              <span className="font-mono text-sm leading-tight font-bold tracking-tight text-white">
                {portfolioData.brandLogo}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] leading-tight text-slate-400">
                <span className="text-emerald-300">Available</span>
                {istTime && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="text-cyan-300/90">{istTime}</span>
                  </>
                )}
              </span>
            </div>
          </a>

          {/* Right: Quick GitHub + Shimmering Let's Talk CTA */}
          <div className="relative z-10 flex items-center gap-2">
            <motion.a
              whileTap={{ scale: 0.92 }}
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-colors active:border-cyan-400/50 active:text-cyan-300"
            >
              <Github className="h-3.5 w-3.5" />
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              onClick={onOpenHireModal}
              className="group/mcta relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-3.5 py-1.5 text-[11px] font-bold text-slate-950 shadow-[0_4px_18px_rgba(6,182,212,0.38)]"
            >
              {/* Continuous Light Sweep */}
              <motion.span
                aria-hidden="true"
                animate={{ x: ["-130%", "230%"] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />
              <Sparkles className="relative z-10 h-3 w-3" />
              <span className="relative z-10">Let&apos;s Talk</span>
              <ArrowUpRight className="relative z-10 h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Desktop Top Header (Non-Sticky — Scrolls Naturally With Page) */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: smoothEase }}
        className="relative z-40 hidden px-4 pt-5 md:block"
      >
        <nav
          onMouseMove={handleMouseMove}
          className="group/nav relative mx-auto flex max-w-5xl items-center justify-between overflow-hidden rounded-full border border-white/12 bg-[#0b1120]/75 px-5 py-3 shadow-[0_14px_40px_rgba(2,6,23,0.65)] backdrop-blur-xl transition-colors duration-300 hover:border-white/20"
        >
          {/* Interactive Cursor Spotlight Glow */}
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-full opacity-0 transition-opacity duration-300 group-hover/nav:opacity-100"
            style={{
              background: useMotionTemplate`
                radial-gradient(
                  320px circle at ${mouseX}px ${mouseY}px,
                  rgba(34, 211, 238, 0.14),
                  transparent 80%
                )
              `,
            }}
          />

          {/* Top Subtle Glass Highlight */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent" />

          {/* Brand + Live Status */}
          <div className="relative z-10 flex items-center gap-3">
            <a href="#home" className="group flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-violet-500/10 text-cyan-300 shadow-inner transition-all duration-300 group-hover:rotate-6 group-hover:scale-105 group-hover:border-cyan-400">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="font-mono text-sm font-bold tracking-tight text-white">
                {portfolioData.brandLogo}
              </span>
            </a>

            {/* Available Status Badge */}
            <div className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 lg:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[11px] font-medium text-emerald-300">
                Available
              </span>
            </div>
          </div>

          {/* Desktop Center Navigation Links */}
          <div className="relative z-10 flex items-center gap-1 p-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeDesktopNav"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/30 bg-gradient-to-b from-cyan-400/20 to-sky-500/10 shadow-[0_0_15px_rgba(34,211,238,0.18)]"
                    >
                      <span className="absolute inset-x-2 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
                    </motion.span>
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="relative z-10 flex items-center gap-2.5">
            <motion.a
              whileHover={{ scale: 1.06, rotate: 4 }}
              whileTap={{ scale: 0.95 }}
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </motion.a>

            {/* Shimmering CTA Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenHireModal}
              className="group/btn relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-4 py-2 text-xs font-bold text-slate-950 shadow-[0_4px_20px_rgba(6,182,212,0.35)] transition-shadow hover:shadow-[0_6px_28px_rgba(6,182,212,0.55)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-in-out group-hover/btn:translate-x-full" />
              <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:rotate-12" />
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </motion.button>
          </div>
        </nav>
      </motion.header>
      {/* Mobile Bottom Floating Dock:
          - Hidden initially at top of page
          - Hidden while actively scrolling
          - Smoothly slides & fades in once scroll stops below threshold */}
      <motion.nav
        aria-label="Mobile bottom navigation"
        initial={{ y: 100, opacity: 0, scale: 0.96 }}
        animate={
          isMobileDockVisible
            ? { y: 0, opacity: 1, scale: 1 }
            : { y: 100, opacity: 0, scale: 0.96 }
        }
        transition={
          isMobileDockVisible
            ? { type: "spring", stiffness: 320, damping: 28, mass: 0.8 }
            : { duration: 0.22, ease: smoothEase }
        }
        style={{ pointerEvents: isMobileDockVisible ? "auto" : "none" }}
        className="fixed right-0 bottom-0 left-0 z-50 mx-auto max-w-screen md:hidden"
      >
        <div className="relative flex items-center justify-between gap-1 overflow-hidden rounded-t-2xl border border-white/15 bg-[#070b14]/92 px-2 py-2 shadow-[0_18px_45px_rgba(2,6,23,0.92)] backdrop-blur-2xl">
          {/* Top Cyan Glass Accent */}
          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

          {mobileDockItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <motion.a
                key={item.id}
                href={item.href}
                whileTap={{ scale: 0.92 }}
                onClick={() => setActiveSection(item.id)}
                className={`relative flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-cyan-300"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMobileDockPill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/30 bg-gradient-to-b from-cyan-400/20 to-sky-500/10 shadow-[0_0_16px_rgba(34,211,238,0.2)]"
                  />
                )}
                <Icon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isActive ? "scale-110 text-cyan-300" : ""
                  }`}
                />
                <span className="leading-none">{item.label}</span>
              </motion.a>
            );
          })}

          {/* Quick Hire Action Button on Right Edge of Dock */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.92 }}
            onClick={onOpenHireModal}
            aria-label="Hire Me"
            className="ml-1 flex shrink-0 flex-col items-center justify-center gap-1 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-400 to-indigo-400 px-3 py-1.5 text-[10px] font-bold text-slate-950 shadow-[0_4px_16px_rgba(6,182,212,0.35)]"
          >
            <Sparkles className="h-4 w-4" />
            <span className="leading-none">Hire</span>
          </motion.button>
        </div>
      </motion.nav>
    </>
  );
}
