// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { portfolioData } from "../../data/portfolioData";
// import { fadeUpSmooth, smoothEase } from "../../utils/motion";
// import SectionHeading from "../common/SectionHeading";

// export default function SkillsSection() {
//   const { categories, barsByCategory, tileGrid, marqueeItems } =
//     portfolioData.skills;
//   const [activeTab, setActiveTab] = useState(categories[0]);
//   const [hoveredTile, setHoveredTile] = useState(null);

//   const activeBars = barsByCategory[activeTab] || [];

//   return (
//     <section
//       id="skills"
//       className="relative z-10 mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8"
//     >
//       <SectionHeading
//         eyebrow="Technical Arsenal"
//         whiteText="Skills &"
//         accentText="Stack"
//       />

//       <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.05fr]">
//         {/* Left: Animated Category Pills + Smooth Progress Bars */}
//         <div>
//           <div className="flex flex-wrap gap-2">
//             {categories.map((cat) => {
//               const isSelected = cat === activeTab;
//               return (
//                 <button
//                   key={cat}
//                   onClick={() => setActiveTab(cat)}
//                   className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${
//                     isSelected
//                       ? "text-slate-950"
//                       : "border border-white/10 bg-[#0b1120]/85 text-slate-400 hover:border-cyan-400/40 hover:text-slate-100"
//                   }`}
//                 >
//                   {isSelected && (
//                     <motion.span
//                       layoutId="activeSkillTab"
//                       transition={{
//                         type: "spring",
//                         stiffness: 340,
//                         damping: 28,
//                       }}
//                       className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 shadow-[0_4px_18px_rgba(6,182,212,0.3)]"
//                     />
//                   )}
//                   {cat}
//                 </button>
//               );
//             })}
//           </div>

//           <AnimatePresence mode="wait">
//             <motion.div
//               key={activeTab}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.28, ease: smoothEase }}
//               className="mt-8 space-y-5"
//             >
//               {activeBars.map((skill, idx) => (
//                 <div key={skill.name}>
//                   <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
//                     <span className="text-slate-200">{skill.name}</span>
//                     <span className="font-mono text-cyan-300">
//                       {skill.level}%
//                     </span>
//                   </div>
//                   <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06] p-[1px]">
//                     <motion.div
//                       initial={{ width: 0 }}
//                       animate={{ width: `${skill.level}%` }}
//                       transition={{
//                         duration: 0.75,
//                         delay: idx * 0.05,
//                         ease: smoothEase,
//                       }}
//                       className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500"
//                     />
//                   </div>
//                 </div>
//               ))}
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* Right: Interactive Technology Matrix */}
//         <motion.div
//           variants={fadeUpSmooth}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           className="grid grid-cols-4 gap-2.5 sm:grid-cols-7"
//         >
//           {tileGrid.map((tile) => {
//             const isCategoryMatch = tile.category === activeTab;
//             const isHovered = hoveredTile === tile.name;

//             return (
//               <div
//                 key={tile.name}
//                 onMouseEnter={() => setHoveredTile(tile.name)}
//                 onMouseLeave={() => setHoveredTile(null)}
//                 className={`group relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border p-2 text-center transition-all duration-200 ${
//                   isHovered
//                     ? "scale-105 border-cyan-400 bg-cyan-400/15 shadow-[0_0_26px_rgba(6,182,212,0.3)]"
//                     : isCategoryMatch
//                       ? "border-cyan-400/35 bg-[#0e1629]"
//                       : "border-white/[0.07] bg-[#090f1d]/85 opacity-60 hover:opacity-100"
//                 }`}
//               >
//                 {isHovered && (
//                   <span className="pointer-events-none absolute -top-7 z-20 rounded-md bg-gradient-to-r from-cyan-400 to-sky-400 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950 shadow-md">
//                     {tile.level}
//                   </span>
//                 )}

//                 <span
//                   className={`font-mono text-xs font-extrabold tracking-tight ${
//                     isHovered || isCategoryMatch
//                       ? "text-cyan-300"
//                       : "text-slate-400"
//                   }`}
//                 >
//                   {tile.short}
//                 </span>
//                 <span className="mt-1 line-clamp-1 text-[9px] text-slate-400 group-hover:text-slate-100">
//                   {tile.name}
//                 </span>
//               </div>
//             );
//           })}
//         </motion.div>
//       </div>

//       {/* Smooth Infinite Tech Stack Marquee */}
//       <div className="mt-20">
//         <p className="mb-6 text-center font-mono text-[11px] font-semibold tracking-[0.24em] text-slate-500 uppercase">
//           Production Stack Marquee
//         </p>

//         <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
//           <div className="animate-marquee gap-4">
//             {[...marqueeItems, ...marqueeItems].map((item, index) => (
//               <div
//                 key={`${item.label}-${index}`}
//                 className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0b1120]/90 px-4 py-2.5 transition duration-200 hover:border-cyan-400/45"
//               >
//                 <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/12 font-mono text-xs font-bold text-cyan-300">
//                   {item.badge}
//                 </span>
//                 <span className="text-xs font-semibold text-slate-300">
//                   {item.label}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Network,
  Palette,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
  Wrench,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { fadeUpSmooth, smoothEase } from "../../utils/motion";
import SectionHeading from "../common/SectionHeading";

const lucideIconMap = {
  Code2,
  FileCode2,
  Braces,
  Palette,
  Layers,
  Globe,
  Server,
  Database,
  ShieldCheck,
  Lock,
  KeyRound,
  Cloud,
  GitBranch,
  Terminal,
  Webhook,
  Workflow,
  Cpu,
  Network,
  Rocket,
  Sparkles,
  Wrench,
};

const categoryIconMap = {
  Frontend: Code2,
  Styling: Palette,
  Backend: Server,
  Database: Database,
  "Authentication & Security": ShieldCheck,
  Integrations: Webhook,
  "Tools & DevOps": Cloud,
  Animation: Sparkles,
  "Problem Solving": Workflow,
};

function resolveStackIcon(item) {
  if (item?.icon && lucideIconMap[item.icon]) {
    return lucideIconMap[item.icon];
  }

  const key =
    `${item?.short || ""} ${item?.name || ""} ${item?.label || ""}`.toLowerCase();

  if (
    key.includes("html") ||
    key.includes("css") ||
    key.includes("tailwind") ||
    key.includes("bootstrap")
  ) {
    return Palette;
  }
  if (
    key.includes("react") ||
    key.includes("next") ||
    key.includes("ctx") ||
    key.includes("context") ||
    key.includes("rr") ||
    key.includes("router")
  ) {
    return Layers;
  }
  if (
    key.includes("js") ||
    key.includes("ts") ||
    key.includes("javascript") ||
    key.includes("typescript") ||
    key.includes("json")
  ) {
    return Braces;
  }
  if (
    key.includes("node") ||
    key.includes("express") ||
    key.includes("api") ||
    key.includes("ex")
  ) {
    return Server;
  }
  if (
    key.includes("mongo") ||
    key.includes("mdb") ||
    key.includes("mgs") ||
    key.includes("mongoose") ||
    key.includes("idx") ||
    key.includes("agg") ||
    key.includes("sql")
  ) {
    return Database;
  }
  if (
    key.includes("jwt") ||
    key.includes("auth") ||
    key.includes("rbac") ||
    key.includes("otp") ||
    key.includes("ssl") ||
    key.includes("cors") ||
    key.includes("helmet")
  ) {
    return ShieldCheck;
  }
  if (
    key.includes("razor") ||
    key.includes("rzp") ||
    key.includes("wh") ||
    key.includes("webhook") ||
    key.includes("dns") ||
    key.includes("3rd") ||
    key.includes("socket")
  ) {
    return Webhook;
  }
  if (key.includes("git") || key.includes("gh") || key.includes("github")) {
    return GitBranch;
  }
  if (
    key.includes("vps") ||
    key.includes("nginx") ||
    key.includes("ngx") ||
    key.includes("linux") ||
    key.includes("docker") ||
    key.includes("vercel")
  ) {
    return Cloud;
  }
  if (
    key.includes("framer") ||
    key.includes("motion") ||
    key.includes("anim")
  ) {
    return Sparkles;
  }
  if (
    key.includes("postman") ||
    key.includes("pm") ||
    key.includes("vite") ||
    key.includes("npm") ||
    key.includes("saas")
  ) {
    return Wrench;
  }

  return categoryIconMap[item?.category] || Cpu;
}

export default function SkillsSection() {
  const { categories, barsByCategory, tileGrid, marqueeItems } =
    portfolioData.skills;
  const [activeTab, setActiveTab] = useState(categories[0]);
  const [hoveredTile, setHoveredTile] = useState(null);

  const activeBars = barsByCategory[activeTab] || [];
  const matchingTiles = tileGrid.filter((t) => t.category === activeTab);
  const avgScore =
    activeBars.length > 0
      ? Math.round(
          activeBars.reduce((acc, s) => acc + Number(s.level || 0), 0) /
            activeBars.length,
        )
      : null;

  const ActiveCategoryIcon = categoryIconMap[activeTab] || Code2;

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Technical Arsenal"
        whiteText="Skills &"
        accentText="Stack"
      />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.08fr] lg:items-start">
        {/* Left: Animated Category Menu + Proficiency Bars */}
        <div className="rounded-3xl border border-white/10 bg-[#0b1120]/80 p-5 shadow-[0_16px_44px_rgba(2,6,23,0.55)] backdrop-blur-xl sm:p-6">
          {/* Category Selector Menu */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isSelected = cat === activeTab;
              const TabIcon = categoryIconMap[cat] || Code2;

              return (
                <motion.button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(cat)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${
                    isSelected
                      ? "text-slate-950"
                      : "border border-white/10 bg-[#070b14]/80 text-slate-400 hover:border-cyan-400/40 hover:text-slate-100"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 shadow-[0_4px_20px_rgba(6,182,212,0.35)]"
                    />
                  )}
                  <TabIcon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isSelected ? "text-slate-950" : "text-cyan-400/80"
                    }`}
                  />
                  <span>{cat}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Selected Category Status Strip */}
          <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <ActiveCategoryIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                  {activeTab}
                </p>
                <p className="text-[11px] text-slate-400">
                  {matchingTiles.length} stack modules highlighted
                </p>
              </div>
            </div>

            {avgScore !== null && (
              <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
                AVG {avgScore}%
              </span>
            )}
          </div>

          {/* Animated Proficiency Bars */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: smoothEase }}
              className="mt-6 space-y-4"
            >
              {activeBars.map((skill, idx) => {
                const SkillIcon = resolveStackIcon({
                  name: skill.name,
                  icon: skill.icon,
                  category: activeTab,
                });

                return (
                  <div key={skill.name} className="group">
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="flex items-center gap-2 text-slate-200 transition-colors group-hover:text-cyan-200">
                        <SkillIcon className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{skill.name}</span>
                      </span>
                      <span className="font-mono text-cyan-300">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06] p-[1px]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{
                          duration: 0.75,
                          delay: idx * 0.05,
                          ease: smoothEase,
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                      />
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Interactive Icon Tech Matrix */}
        <motion.div
          variants={fadeUpSmooth}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-5 xl:grid-cols-6"
        >
          {tileGrid.map((tile) => {
            const isCategoryMatch = tile.category === activeTab;
            const isHovered = hoveredTile === tile.name;
            const TileIcon = resolveStackIcon(tile);

            return (
              <motion.button
                key={tile.name}
                type="button"
                whileHover={{ y: -4, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                onClick={() => {
                  if (tile.category && categories.includes(tile.category)) {
                    setActiveTab(tile.category);
                  }
                }}
                onMouseEnter={() => setHoveredTile(tile.name)}
                onMouseLeave={() => setHoveredTile(null)}
                className={`group relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border p-2.5 text-center backdrop-blur-md transition-colors duration-200 ${
                  isHovered
                    ? "border-cyan-400 bg-cyan-400/15 shadow-[0_0_26px_rgba(6,182,212,0.3)]"
                    : isCategoryMatch
                      ? "border-cyan-400/40 bg-[#0e172c]/95 shadow-[0_8px_24px_rgba(6,182,212,0.1)]"
                      : "border-white/[0.08] bg-[#080d1a]/80 opacity-65 hover:border-white/20 hover:opacity-100"
                }`}
              >
                {isHovered && tile.level && (
                  <motion.span
                    initial={{ opacity: 0, y: 4, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="pointer-events-none absolute -top-7 z-20 rounded-md bg-gradient-to-r from-cyan-400 to-sky-400 px-2 py-0.5 font-mono text-[10px] font-bold whitespace-nowrap text-slate-950 shadow-md"
                  >
                    {tile.level}
                  </motion.span>
                )}

                <span
                  className={`mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl border transition-all duration-200 ${
                    isHovered || isCategoryMatch
                      ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.22)]"
                      : "border-white/[0.08] bg-white/[0.03] text-slate-400 group-hover:text-cyan-300"
                  }`}
                >
                  <TileIcon className="h-4 w-4" />
                </span>

                <span
                  className={`font-mono text-[11px] font-bold tracking-tight ${
                    isHovered || isCategoryMatch
                      ? "text-white"
                      : "text-slate-300"
                  }`}
                >
                  {tile.short}
                </span>

                <span className="mt-0.5 line-clamp-1 text-[10px] text-slate-400 transition-colors group-hover:text-slate-200">
                  {tile.name}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Smooth Infinite Tech Stack Marquee */}
      <div className="mt-20">
        <p className="mb-6 text-center font-mono text-[11px] font-semibold tracking-[0.24em] text-slate-500 uppercase">
          Production Stack Marquee
        </p>

        <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex w-max gap-3.5">
            {[...marqueeItems, ...marqueeItems].map((item, index) => {
              const MarqueeIcon = resolveStackIcon(item);

              return (
                <div
                  key={`${item.label}-${index}`}
                  className="group flex shrink-0 items-center gap-2.5 rounded-xl border border-white/10 bg-[#0b1120]/90 px-4 py-2.5 backdrop-blur-md transition-colors duration-200 hover:border-cyan-400/45 hover:bg-[#0e172c]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-transform duration-200 group-hover:scale-105">
                    <MarqueeIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-semibold whitespace-nowrap text-slate-300 transition-colors group-hover:text-white">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
