import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Radio,
  Sparkles,
  Terminal,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { fadeUpSmooth, smoothEase, staggerContainer } from "../../utils/motion";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function formatIndiaTime() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "IST Live";
  }
}

export default function Footer() {
  const [istTime, setIstTime] = useState(() => formatIndiaTime());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIstTime(formatIndiaTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyEmail = () => {
    if (!portfolioData.email) return;
    navigator.clipboard?.writeText(portfolioData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-[#04070f]/95 pt-16 pb-10 backdrop-blur-2xl">
      {/* Top Glowing Glass Rim */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      {/* Ambient Breathing Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.1, 0.96, 1],
          opacity: [0.16, 0.3, 0.16],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-28 left-1/2 -z-10 h-[320px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-sky-500/10 to-violet-600/20 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Developer Console Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-8 pb-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.95fr]"
        >
          {/* Brand & Live Telemetry */}
          <motion.div variants={fadeUpSmooth} className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#home"
                className="group inline-flex items-center gap-2.5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 transition duration-300 group-hover:rotate-6 group-hover:border-cyan-400">
                  <Terminal className="h-4 w-4" />
                </span>
                <span className="font-mono text-base font-bold tracking-tight text-white">
                  {portfolioData.brandLogo}
                </span>
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {portfolioData.availability}
              </span>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              {portfolioData.tagline}. Delivering full-stack MERN platforms,
              custom CRMs, and multi-tenant SaaS architectures with production
              Nginx &amp; VPS reliability.
            </p>

            {/* Real-Time IST Clock + Quick Email Copy */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#090f1d]/90 px-3 py-1.5 font-mono text-xs text-cyan-200">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="flex items-center justify-center"
                >
                  <Radio className="h-3.5 w-3.5 text-cyan-400" />
                </motion.span>
                <span>Coimbatore, IN • {istTime}</span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#090f1d]/90 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/45 hover:text-cyan-300"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{portfolioData.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div variants={fadeUpSmooth}>
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-cyan-400 uppercase">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-1">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors duration-200 hover:text-cyan-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-slate-600 transition-all duration-200 group-hover:w-2.5 group-hover:bg-cyan-400" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect & Direct Actions */}
          <motion.div variants={fadeUpSmooth} className="space-y-4">
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-violet-300 uppercase">
              Connect &amp; Profiles
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <motion.a
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href={portfolioData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1120] px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-400/45 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1120] px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-violet-400/45 hover:text-violet-300"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </motion.a>

              {portfolioData.socials.instagram && (
                <motion.a
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={portfolioData.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1120] px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-pink-400/45 hover:text-pink-300"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </motion.a>
              )}
            </div>

            <a
              href="#contact"
              className="group/cta inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 font-mono text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-400 hover:bg-cyan-400/15"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Start a Project Brief</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Centerpiece Animated Developer Display Name + Scroll To Top */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden border-t border-white/[0.06] py-8">
          <div className="relative flex items-center justify-center overflow-hidden">
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              animate={{
                y: [0, -6, 0],
                letterSpacing: ["0.06em", "0.08em", "0.06em"],
              }}
              transition={{
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                letterSpacing: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                opacity: { duration: 0.75, ease: smoothEase },
              }}
              className="font-display select-none bg-gradient-to-b from-white via-cyan-100/85 to-slate-700/60 bg-clip-text text-center text-[clamp(2.2rem,8.5vw,6.8rem)] leading-none font-black text-transparent uppercase"
            >
              {portfolioData.fullName}
            </motion.p>

            {/* Continuous Sweeping Sheen Across the Full Name */}
            <motion.span
              aria-hidden="true"
              animate={{ x: ["-120%", "220%"] }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent blur-sm"
            />
          </div>

          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="group/top relative mt-6 inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 text-slate-950 shadow-[0_8px_24px_rgba(6,182,212,0.35)] transition-shadow hover:shadow-[0_12px_32px_rgba(6,182,212,0.55)]"
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-200 group-hover/top:-translate-y-0.5" />
          </motion.button>
        </div>

        {/* Bottom Copyright & Stack Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-slate-500 sm:flex-row">
          <p className="flex items-center gap-2">
            <span>
              © {new Date().getFullYear()} {portfolioData.fullName}. All rights
              reserved.
            </span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-emerald-400/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              All systems operational
            </span>
            <span className="text-slate-700">•</span>
            <span>React • Vite • Tailwind CSS • Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
