import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Github, Globe, Layers } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { scaleFadeSmooth } from "../../utils/motion";
import SectionHeading from "../common/SectionHeading";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Lock, ShieldAlert, X } from "lucide-react";

export default function ProjectsSection() {
  // Inside your ProjectsSection component:
  const [deniedToast, setDeniedToast] = useState(null);

  useEffect(() => {
    if (!deniedToast) return;
    const timer = setTimeout(() => setDeniedToast(null), 3600);
    return () => clearTimeout(timer);
  }, [deniedToast]);

  const handlePrivateRepoClick = (project) => {
    setDeniedToast({
      title: "Access Denied • Confidential Codebase",
      message: `"${project.title || project.previewHeadline}" is a private client repository under NDA. Live demo & architecture walkthrough available on request.`,
    });
  };
  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="mb-14">
        <SectionHeading
          eyebrow="Production Case Studies"
          whiteText="Featured"
          accentText="Projects"
          centered
        />
      </div>

      <div className="space-y-10">
        {portfolioData.projects.map((project) => (
          <motion.article
            key={project.number}
            variants={scaleFadeSmooth}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1120]/85 p-6 shadow-[0_26px_75px_rgba(2,6,23,0.8)] backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/35 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.02fr_0.98fr]">
              {/* Left: Browser Preview + Technologies */}
              {/* Left: Browser Preview + Technologies */}
              <div className="flex flex-col justify-between">
                <div className="group/browser overflow-hidden rounded-2xl border border-white/10 bg-[#050811] shadow-inner transition-colors duration-300 hover:border-cyan-400/35">
                  {/* Window Header */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                      <span className="ml-2 rounded bg-cyan-400/15 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                        PROJECT_{project.number}
                      </span>
                    </div>
                    <span className="truncate font-mono text-[11px] text-slate-500">
                      {project.previewHeader}
                    </span>
                  </div>

                  {/* Project Screenshot Stage (if project.image is provided) */}
                  {project.image && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07] bg-[#091021]">
                      <img
                        src={project.image}
                        alt={
                          project.previewHeadline ||
                          project.title ||
                          `Project ${project.number}`
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/browser:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-[#070b14]/85 px-2.5 py-0.5 font-mono text-[10px] text-violet-300 backdrop-blur-md">
                        <Layers className="h-3 w-3" />
                        {project.tag}
                      </span>
                    </div>
                  )}

                  {/* Mockup Screen Content */}
                  <div className="p-5 sm:p-6">
                    {!project.image && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] text-violet-300">
                        <Layers className="h-3 w-3" />
                        {project.tag}
                      </span>
                    )}

                    <h4
                      className={`font-display text-xl font-extrabold text-white sm:text-2xl ${
                        !project.image ? "mt-3" : ""
                      }`}
                    >
                      {project.previewHeadline}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {project.previewSub}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      {project.previewMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/[0.07] bg-[#0b1120] p-2.5 transition-colors duration-200 hover:border-cyan-400/30"
                        >
                          <p className="text-[10px] text-slate-500">
                            {m.label}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] font-bold text-cyan-200">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Live Production Platform
                      </span>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 transition hover:text-cyan-300"
                      >
                        <Globe className="h-3 w-3" />
                        Visit Site
                      </a>
                    </div>
                  </div>
                </div>

                {/* Technologies Used */}
                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                        Architecture Stack
                      </p>
                      <h5 className="font-display text-base font-bold text-white">
                        Technologies Used
                      </h5>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                      <Code2 className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-[#0e1629] px-3 py-1.5 font-mono text-xs text-slate-300 transition duration-200 hover:border-cyan-400/45 hover:text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Structured Case Study */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="font-bold text-cyan-400">
                      {project.number}
                    </span>
                    <span className="h-[1px] w-6 bg-white/15" />
                    <span className="text-slate-400">{project.tag}</span>
                  </div>

                  <h3 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {project.title}
                  </h3>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl border border-white/[0.07] bg-[#080d1a] p-4">
                      <p className="font-mono text-[11px] font-bold tracking-wider text-cyan-400 uppercase">
                        01 &nbsp; The Problem
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {project.problem}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-[#080d1a] p-4">
                      <p className="font-mono text-[11px] font-bold tracking-wider text-violet-400 uppercase">
                        02 &nbsp; My Contribution
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {project.contribution}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-[#080d1a] p-4">
                      <p className="font-mono text-[11px] font-bold tracking-wider text-emerald-400 uppercase">
                        03 &nbsp; Key Outcomes
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {project.outcomes}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                  {project.isPrivate || !project.githubUrl ? (
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handlePrivateRepoClick(project)}
                      className="group/lock inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/[0.07] px-4 py-2.5 text-xs font-semibold text-amber-200/90 transition-colors duration-200 hover:border-rose-400/45 hover:bg-rose-500/10 hover:text-rose-200"
                    >
                      <Lock className="h-3.5 w-3.5 text-amber-400 transition-transform duration-200 group-hover/lock:rotate-12 group-hover/lock:text-rose-400" />
                      <span>Private Repo</span>
                    </motion.button>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0e1629] px-4 py-2.5 text-xs font-semibold text-slate-200 transition duration-200 hover:border-cyan-400/45 hover:text-cyan-300"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub Code</span>
                    </a>
                  )}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-[0_6px_20px_rgba(6,182,212,0.28)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(6,182,212,0.4)]"
                  >
                    Live Preview
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      {/* Access Denied Toast Notification */}
      <AnimatePresence>
        {deniedToast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            role="alert"
            className="fixed right-4 bottom-5 left-4 z-50 mx-auto max-w-md overflow-hidden rounded-2xl border border-rose-500/35 bg-[#0b1120]/95 p-4 shadow-[0_20px_50px_rgba(2,6,23,0.9)] backdrop-blur-2xl sm:right-6 sm:left-auto"
          >
            {/* Top Red-Amber Accent Line */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-rose-500 via-amber-400 to-rose-500" />

            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/15 text-rose-400 shadow-[0_0_16px_rgba(244,63,94,0.25)]">
                <ShieldAlert className="h-4 w-4" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs font-bold tracking-wide text-rose-300 uppercase">
                    {deniedToast.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDeniedToast(null)}
                    aria-label="Dismiss notification"
                    className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {deniedToast.message}
                </p>
              </div>
            </div>

            {/* Auto-dismiss Progress Bar */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 3.6, ease: "linear" }}
              className="mt-3 h-0.5 origin-left rounded-full bg-gradient-to-r from-rose-500 to-amber-400"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
