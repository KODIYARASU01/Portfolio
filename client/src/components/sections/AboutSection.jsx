// import { motion } from "framer-motion";
// import {
//   ArrowDownToLine,
//   ArrowUpRight,
//   Award,
//   Briefcase,
//   Cloud,
//   Database,
//   GraduationCap,
//   Layout,
//   Server,
// } from "lucide-react";
// import { portfolioData } from "../../data/portfolioData";
// import {
//   fadeUpSmooth,
//   scaleFadeSmooth,
//   staggerContainer,
// } from "../../utils/motion";
// import SectionHeading from "../common/SectionHeading";

// const iconMap = {
//   Layout: Layout,
//   Server: Server,
//   Database: Database,
//   Cloud: Cloud,
// };

// export default function AboutSection() {
//   const { about } = portfolioData;

//   return (
//     <section
//       id="about"
//       className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8"
//     >
//       <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr]">
//         {/* Left: Narrative & CTAs */}
//         <motion.div
//           variants={staggerContainer}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.25 }}
//         >
//           <SectionHeading
//             eyebrow="Profile & Background"
//             whiteText="About"
//             accentText="Me"
//           />

//           <div className="mt-7 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
//             {about.paragraphs.map((p, i) => (
//               <motion.p key={i} variants={fadeUpSmooth}>
//                 {p}
//               </motion.p>
//             ))}
//           </div>

//           <motion.div
//             variants={fadeUpSmooth}
//             className="mt-8 flex flex-wrap items-center gap-3.5"
//           >
//             <a
//               href="#projects"
//               className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_6px_22px_rgba(6,182,212,0.25)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(6,182,212,0.38)]"
//             >
//               My Projects <ArrowUpRight className="h-4 w-4" />
//             </a>
//             <a
//               href={portfolioData.resumePath}
//               target="_blank"
//               rel="noreferrer"
//               className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0b1120]/90 px-5 py-3 text-sm font-semibold text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:text-cyan-300"
//             >
//               Download Resume <ArrowDownToLine className="h-4 w-4" />
//             </a>
//           </motion.div>
//         </motion.div>

//         {/* Right: Core Focus + 4 Stack Cards */}
//         <motion.div
//           variants={staggerContainer}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           className="space-y-4"
//         >
//           <motion.div
//             variants={scaleFadeSmooth}
//             className="rounded-2xl border border-white/10 bg-[#0b1120]/85 p-6 backdrop-blur-xl"
//           >
//             <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
//               Core Engineering Focus
//             </h3>
//             <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
//               {about.interests.map((item) => (
//                 <div
//                   key={item}
//                   className="flex items-center gap-2.5 text-sm text-slate-300"
//                 >
//                   <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
//                   <span>{item}</span>
//                 </div>
//               ))}
//             </div>
//           </motion.div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             {about.pillars.map((pillar) => {
//               const Icon = iconMap[pillar.icon] || Server;
//               return (
//                 <motion.div
//                   key={pillar.title}
//                   variants={scaleFadeSmooth}
//                   className="group rounded-2xl border border-white/10 bg-[#0b1120]/85 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
//                 >
//                   <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 transition duration-300 group-hover:scale-105 group-hover:border-cyan-400/50">
//                     <Icon className="h-5 w-5" />
//                   </div>
//                   <h4 className="font-display text-base font-bold text-white">
//                     {pillar.title}
//                   </h4>
//                   <p className="mt-1 text-xs leading-relaxed text-slate-400">
//                     {pillar.subtitle}
//                   </p>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </motion.div>
//       </div>

//       {/* Work Experience & Education Row */}
//       <motion.div
//         variants={staggerContainer}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.2 }}
//         className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr]"
//       >
//         <motion.div
//           variants={scaleFadeSmooth}
//           className="rounded-3xl border border-white/10 bg-[#0b1120]/85 p-6 backdrop-blur-xl sm:p-7"
//         >
//           <div className="flex flex-wrap items-start justify-between gap-3">
//             <div className="flex items-center gap-3">
//               <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
//                 <Briefcase className="h-5 w-5" />
//               </span>
//               <div>
//                 <h3 className="font-display text-lg font-bold text-white">
//                   {about.experience.role}
//                 </h3>
//                 <p className="text-sm font-medium text-cyan-300">
//                   {about.experience.company} • {about.experience.location}
//                 </p>
//               </div>
//             </div>
//             <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-300">
//               {about.experience.period}
//             </span>
//           </div>

//           <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
//             {about.experience.highlights.map((bullet, idx) => (
//               <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
//                 <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
//                 <span>{bullet}</span>
//               </li>
//             ))}
//           </ul>
//         </motion.div>

//         <motion.div
//           variants={scaleFadeSmooth}
//           className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0b1120]/85 p-6 backdrop-blur-xl sm:p-7"
//         >
//           <div>
//             <div className="flex items-center gap-3">
//               <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
//                 <GraduationCap className="h-5 w-5" />
//               </span>
//               <div>
//                 <h3 className="font-display text-base font-bold text-white">
//                   Education
//                 </h3>
//                 <p className="font-mono text-xs text-slate-400">
//                   {about.education.period}
//                 </p>
//               </div>
//             </div>
//             <p className="mt-3 text-sm font-semibold text-slate-100">
//               {about.education.degree}
//             </p>
//             <p className="mt-0.5 font-mono text-xs text-cyan-300">
//               Aggregate: {about.education.score}
//             </p>
//             <p className="mt-0.5 text-xs text-slate-400">
//               {about.education.college}
//             </p>
//           </div>

//           <div className="mt-6 border-t border-white/10 pt-5">
//             <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
//               <Award className="h-4 w-4" />
//               Certifications
//             </div>
//             <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
//               {about.education.certifications.map((cert) => (
//                 <li key={cert} className="flex items-start gap-2">
//                   <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
//                   <span>{cert}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Award,
  Bot,
  Briefcase,
  Cloud,
  Database,
  GraduationCap,
  Layout,
  Server,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import {
  fadeUpSmooth,
  scaleFadeSmooth,
  smoothEase,
  staggerContainer,
} from "../../utils/motion";
import SectionHeading from "../common/SectionHeading";

const iconMap = {
  Layout: Layout,
  Server: Server,
  Database: Database,
  Cloud: Cloud,
};

const defaultAiTools = [
  "Cursor / AI Pair Coding",
  "Claude & ChatGPT Architecture",
  "Prompt & Code Refactoring",
  "AI-Assisted Debugging & Tests",
];

export default function AboutSection() {
  const { about } = portfolioData;
  const aiTools = about.aiTools?.length ? about.aiTools : defaultAiTools;

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: Narrative, AI Workflow & CTAs */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col justify-between"
        >
          <div>
            <SectionHeading
              eyebrow="Profile & Background"
              whiteText="About"
              accentText="Me"
            />

            <div className="mt-7 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {about.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  variants={fadeUpSmooth}
                  className="transition-colors duration-200 hover:text-slate-100"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* AI Tools & Productivity Strip */}
            <motion.div
              variants={scaleFadeSmooth}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 340, damping: 26 }}
              className="group relative mt-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120]/85 p-5 shadow-[0_14px_36px_rgba(2,6,23,0.55)] backdrop-blur-xl transition-colors duration-300 hover:border-violet-400/40"
            >
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/45 to-transparent" />

              <div className="mb-3.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/10 text-violet-300">
                    <Bot className="h-4 w-4" />
                  </span>
                  <h3 className="font-mono text-xs font-semibold tracking-[0.16em] text-violet-300 uppercase">
                    AI Tools &amp; Workflow
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                  <Sparkles className="h-3 w-3" />
                  Accelerated Delivery
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {aiTools.map((tool) => (
                  <motion.span
                    key={tool}
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    className="cursor-default rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors duration-200 hover:border-violet-400/45 hover:bg-violet-500/10 hover:text-violet-200"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUpSmooth}
            className="mt-8 flex flex-nowrap items-center gap-3.5"
          >
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              href="#projects"
              className="group/btn relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-5 text-sm font-bold text-slate-950 shadow-[0_6px_22px_rgba(6,182,212,0.28)] transition-shadow duration-200 hover:shadow-[0_12px_30px_rgba(6,182,212,0.45)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-in-out group-hover/btn:translate-x-full" />
              <span>My Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              href={portfolioData.resumePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/12 bg-[#0b1120]/90 px-5 text-sm font-semibold text-slate-200 transition-colors duration-200 hover:border-cyan-400/45 hover:bg-slate-900 hover:text-cyan-300"
            >
              <span>Download Resume</span>
              <ArrowDownToLine className="h-4 w-4" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right: Core Focus + 4 Stack Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-4"
        >
          <motion.div
            variants={scaleFadeSmooth}
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 340, damping: 26 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120]/85 p-6 shadow-[0_14px_36px_rgba(2,6,23,0.55)] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/35"
          >
            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent" />
            <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
              Core Engineering Focus
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {about.interests.map((item) => (
                <div
                  key={item}
                  className="group/item flex items-center gap-2.5 text-sm text-slate-300 transition-colors duration-200 hover:text-white"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.7)] transition-transform duration-200 group-hover/item:scale-125" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {about.pillars.map((pillar) => {
              const Icon = iconMap[pillar.icon] || Server;
              return (
                <motion.div
                  key={pillar.title}
                  variants={scaleFadeSmooth}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120]/85 p-5 shadow-[0_12px_30px_rgba(2,6,23,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/45 hover:shadow-[0_18px_40px_rgba(6,182,212,0.12)]"
                >
                  <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-cyan-400/55 group-hover:bg-cyan-400/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base font-bold text-white transition-colors group-hover:text-cyan-200">
                    {pillar.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {pillar.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Work Experience & Education Row */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr]"
      >
        <motion.div
          variants={scaleFadeSmooth}
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1120]/85 p-6 shadow-[0_16px_42px_rgba(2,6,23,0.55)] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/35 sm:p-7"
        >
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent" />

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                <Briefcase className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {about.experience.role}
                </h3>
                <p className="text-sm font-medium text-cyan-300">
                  {about.experience.company} • {about.experience.location}
                </p>
              </div>
            </div>
            <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-300">
              {about.experience.period}
            </span>
          </div>

          <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
            {about.experience.highlights.map((bullet, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  delay: 0.1 + idx * 0.06,
                  duration: 0.35,
                  ease: smoothEase,
                }}
                className="flex items-start gap-2.5 leading-relaxed"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.65)]" />
                <span>{bullet}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={scaleFadeSmooth}
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0b1120]/85 p-6 shadow-[0_16px_42px_rgba(2,6,23,0.55)] backdrop-blur-xl transition-colors duration-300 hover:border-violet-400/35 sm:p-7"
        >
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/35 to-transparent" />

          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300 transition-transform duration-300 group-hover:scale-105">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Education
                </h3>
                <p className="font-mono text-xs text-slate-400">
                  {about.education.period}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-100">
              {about.education.degree}
            </p>
            <p className="mt-0.5 font-mono text-xs text-cyan-300">
              Aggregate: {about.education.score}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              {about.education.college}
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              <Award className="h-4 w-4" />
              Certifications
            </div>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
              {about.education.certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
