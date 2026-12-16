// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Code2 } from "lucide-react";
// import { portfolioData } from "../../data/portfolioData";
// import { fadeUpSmooth, smoothEase } from "../../utils/motion";
// import SectionHeading from "../common/SectionHeading";
// import { CATEGORY_ICONS, resolveSkillIcon } from "./skillIcons";
// import { skillsStyles as s } from "./skillsSection.styles";
// import BrandTechIcon from "./BrandTechIcon";
// import TechBrandIcon from "./TechBrandIcon";

// export default function SkillsSection() {
//   const { categories, barsByCategory, tileGrid, marqueeItems } =
//     portfolioData.skills;

//   const [activeTab, setActiveTab] = useState(categories[0]);
//   const [hoveredTile, setHoveredTile] = useState(null);

//   const activeBars = barsByCategory[activeTab] || [];
//   const matchingTiles = tileGrid.filter((tile) => tile.category === activeTab);

//   const avgScore =
//     activeBars.length > 0
//       ? Math.round(
//           activeBars.reduce((sum, item) => sum + Number(item.level || 0), 0) /
//             activeBars.length,
//         )
//       : null;

//   const ActiveCategoryIcon = CATEGORY_ICONS[activeTab] || Code2;
//   const HoveredIcon = hoveredTile ? resolveSkillIcon(hoveredTile) : null;

//   return (
//     <section id="skills" className={s.section}>
//       <SectionHeading
//         eyebrow="Technical Arsenal"
//         whiteText="Skills &"
//         accentText="Stack"
//       />

//       <div className={s.layoutGrid}>
//         {/* Left Arrangement: Category Tabs + Selected Summary + Proficiency Bars */}
//         <div className={s.leftPanel}>
//           <div
//             role="tablist"
//             aria-label="Skill categories"
//             className={s.tabList}
//           >
//             {categories.map((category) => {
//               const isSelected = category === activeTab;
//               const TabIcon = CATEGORY_ICONS[category] || Code2;

//               return (
//                 <motion.button
//                   key={category}
//                   type="button"
//                   role="tab"
//                   aria-selected={isSelected}
//                   whileTap={{ scale: 0.97 }}
//                   onClick={() => setActiveTab(category)}
//                   className={`${s.tabBase} ${
//                     isSelected ? s.tabActive : s.tabInactive
//                   }`}
//                 >
//                   {isSelected && (
//                     <motion.span
//                       layoutId="activeSkillTab"
//                       transition={{
//                         type: "spring",
//                         stiffness: 380,
//                         damping: 30,
//                       }}
//                       className={s.tabActiveIndicator}
//                     />
//                   )}
//                   <TabIcon
//                     className={`h-3.5 w-3.5 shrink-0 ${
//                       isSelected ? "text-slate-950" : "text-cyan-400/80"
//                     }`}
//                   />
//                   <span>{category}</span>
//                 </motion.button>
//               );
//             })}
//           </div>

//           {/* Selected Category Info Bar */}
//           <div className={s.statusBar}>
//             <div className="flex min-w-0 items-center gap-2.5">
//               <span className={s.statusIconBox}>
//                 <ActiveCategoryIcon className="h-4 w-4" />
//               </span>
//               <div className="min-w-0">
//                 <p className="truncate font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
//                   {activeTab}
//                 </p>
//                 <p className="truncate text-[11px] text-slate-400">
//                   {matchingTiles.length} stack tiles matched
//                 </p>
//               </div>
//             </div>

//             {avgScore !== null && (
//               <span className={s.statusBadge}>AVG {avgScore}%</span>
//             )}
//           </div>

//           {/* Animated Proficiency Bars */}
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={activeTab}
//               initial={{ opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -12 }}
//               transition={{ duration: 0.3, ease: smoothEase }}
//               className={s.barsContainer}
//             >
//               {activeBars.map((skill, index) => {
//                 const SkillIcon = resolveSkillIcon({
//                   ...skill,
//                   category: activeTab,
//                 });

//                 return (
//                   <div key={skill.name} className="group">
//                     <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold">
//                       <span className="flex items-center gap-2 text-slate-200 transition-colors group-hover:text-cyan-200">
//                         <SkillIcon className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
//                         <span className="truncate text-sm">{skill.name}</span>
//                       </span>
//                       <span className="font-mono text-cyan-300">
//                         {skill.level}%
//                       </span>
//                     </div>

//                     <div className={s.barTrack}>
//                       <motion.div
//                         initial={{ width: 0 }}
//                         animate={{ width: `${skill.level}%` }}
//                         transition={{
//                           duration: 0.75,
//                           delay: index * 0.05,
//                           ease: smoothEase,
//                         }}
//                         className={s.barFill}
//                       />
//                     </div>
//                   </div>
//                 );
//               })}
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* Right Arrangement: Live Tile Inspector + Icon Stack Matrix */}
//         <motion.div
//           variants={fadeUpSmooth}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           className={s.rightPanel}
//         >
//           {/* Live Hover / Selection Inspector Strip */}
//           <div className={s.inspectorBar}>
//             {hoveredTile && HoveredIcon ? (
//               <div className="flex min-w-0 items-center gap-2.5">
//                 <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/15 text-cyan-300">
//                   <HoveredIcon className="h-3.5 w-3.5" />
//                 </span>
//                 <div className="min-w-0">
//                   <p className="truncate text-xs font-bold text-white">
//                     {hoveredTile.name}
//                   </p>
//                   <p className="truncate font-mono text-[10px] text-cyan-300">
//                     {hoveredTile.category}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <p className="font-mono text-[11px] text-slate-400">
//                 Hover a tile to inspect or click to switch category
//               </p>
//             )}

//             {hoveredTile?.level && (
//               <span className="rounded-md bg-gradient-to-r from-cyan-400 to-sky-400 px-2 py-0.5 font-mono text-[10px] font-bold whitespace-nowrap text-slate-950">
//                 {hoveredTile.level}
//               </span>
//             )}
//           </div>

//           {/* Inside SkillsSection.jsx */}
//           <div className={s.tileGrid}>
//             {tileGrid.map((tile) => {
//               const isCategoryMatch = tile.category === activeTab;
//               const isHovered = hoveredTile?.name === tile.name;

//               return (
//                 <motion.button
//                   key={tile.name}
//                   type="button"
//                   whileHover={{ y: -4, scale: 1.03 }}
//                   whileTap={{ scale: 0.96 }}
//                   transition={{ type: "spring", stiffness: 380, damping: 24 }}
//                   onClick={() => {
//                     if (tile.category && categories.includes(tile.category)) {
//                       setActiveTab(tile.category);
//                     }
//                   }}
//                   onMouseEnter={() => setHoveredTile(tile)}
//                   onMouseLeave={() => setHoveredTile(null)}
//                   className={`${s.tileBase} ${
//                     isHovered
//                       ? s.tileHovered
//                       : isCategoryMatch
//                         ? s.tileMatched
//                         : s.tileDefault
//                   }`}
//                 >
//                   <span
//                     className={`${s.tileIconWrap} ${
//                       isHovered || isCategoryMatch
//                         ? s.tileIconMatched
//                         : s.tileIconIdle
//                     }`}
//                   >
//                     <TechBrandIcon item={tile} className="h-4 w-4" />
//                   </span>

//                   <span
//                     className={`font-mono text-[11px] font-bold tracking-tight ${
//                       isHovered || isCategoryMatch
//                         ? "text-white"
//                         : "text-slate-300"
//                     }`}
//                   >
//                     {tile.short}
//                   </span>

//                   <span className="mt-0.5 line-clamp-1 text-[10px] text-slate-400 transition-colors group-hover:text-slate-200">
//                     {tile.name}
//                   </span>
//                 </motion.button>
//               );
//             })}
//           </div>
//         </motion.div>
//       </div>

//       {/* Bottom Arrangement: Infinite Tech Stack Marquee */}
//       <div className={s.marqueeSection}>
//         <p className={s.marqueeHeading}>My Tech Stack</p>

//         <div className={s.marqueeMask}>
//           <div className={s.marqueeTrack}>
//             {[...marqueeItems, ...marqueeItems].map((item, index) => (
//               <div
//                 key={`${item.label}-${index}`}
//                 title={item.label}
//                 className="group flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-[#0b1120]/85 px-4 py-3 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-[#0e172c]"
//               >
//                 <BrandTechIcon
//                   item={item}
//                   className="h-6 w-6 text-slate-200 transition-transform duration-200 group-hover:scale-110 group-hover:text-cyan-300"
//                 />
//                 <span className="text-xs font-semibold whitespace-nowrap text-slate-300 transition-colors group-hover:text-white">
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
import { Code2 } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { fadeUpSmooth, smoothEase } from "../../utils/motion";
import SectionHeading from "../common/SectionHeading";
import { CATEGORY_ICONS } from "./skillIcons";
import { skillsStyles as s } from "./skillsSection.styles";
import TechBrandIcon from "./TechBrandIcon";

export default function SkillsSection() {
  const { categories, barsByCategory, tileGrid, marqueeItems } =
    portfolioData.skills;

  const [activeTab, setActiveTab] = useState(categories[0]);
  const [hoveredTile, setHoveredTile] = useState(null);

  const activeBars = barsByCategory[activeTab] || [];
  const matchingTiles = tileGrid.filter((tile) => tile.category === activeTab);

  const avgScore =
    activeBars.length > 0
      ? Math.round(
          activeBars.reduce((sum, item) => sum + Number(item.level || 0), 0) /
            activeBars.length,
        )
      : null;

  const ActiveCategoryIcon = CATEGORY_ICONS[activeTab] || Code2;

  return (
    <section id="skills" className={s.section}>
      <SectionHeading
        eyebrow="Technical Arsenal"
        whiteText="Skills &"
        accentText="Stack"
      />

      <div className={s.layoutGrid}>
        {/* Left Arrangement: Category Tabs + Selected Summary + Proficiency Bars */}
        <div className={s.leftPanel}>
          <div
            role="tablist"
            aria-label="Skill categories"
            className={s.tabList}
          >
            {categories.map((category) => {
              const isSelected = category === activeTab;
              const TabIcon = CATEGORY_ICONS[category] || Code2;

              return (
                <motion.button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(category)}
                  className={`${s.tabBase} ${
                    isSelected ? s.tabActive : s.tabInactive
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
                      className={s.tabActiveIndicator}
                    />
                  )}
                  <TabIcon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isSelected ? "text-slate-950" : "text-cyan-400/80"
                    }`}
                  />
                  <span>{category}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Selected Category Info Bar */}
          <div className={s.statusBar}>
            <div className="flex min-w-0 items-center gap-2.5">
              <span className={s.statusIconBox}>
                <ActiveCategoryIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                  {activeTab}
                </p>
                <p className="truncate text-[11px] text-slate-400">
                  {matchingTiles.length} stack tiles matched
                </p>
              </div>
            </div>

            {avgScore !== null && (
              <span className={s.statusBadge}>AVG {avgScore}%</span>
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
              className={s.barsContainer}
            >
              {activeBars.map((skill, index) => (
                <div key={skill.name} className="group">
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="flex min-w-0 items-center gap-2 text-slate-200 transition-colors group-hover:text-cyan-200">
                      <TechBrandIcon
                        item={{ ...skill, category: activeTab }}
                        className="h-3.5 w-3.5 shrink-0 text-cyan-400"
                      />
                      <span className="truncate text-sm">{skill.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-cyan-300">
                      {skill.level}%
                    </span>
                  </div>

                  <div className={s.barTrack}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{
                        duration: 0.75,
                        delay: index * 0.05,
                        ease: smoothEase,
                      }}
                      className={s.barFill}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Arrangement: Live Tile Inspector + Icon Stack Matrix */}
        <motion.div
          variants={fadeUpSmooth}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className={s.rightPanel}
        >
          {/* Live Hover / Selection Inspector Strip */}
          <div className={s.inspectorBar}>
            {hoveredTile ? (
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/15 text-cyan-300">
                  <TechBrandIcon item={hoveredTile} className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">
                    {hoveredTile.name}
                  </p>
                  <p className="truncate font-mono text-[10px] text-cyan-300">
                    {hoveredTile.category}
                  </p>
                </div>
              </div>
            ) : (
              <p className="font-mono text-[11px] text-slate-400">
                Hover a tile to inspect or click to switch category
              </p>
            )}

            {hoveredTile?.level && (
              <span className="rounded-md bg-gradient-to-r from-cyan-400 to-sky-400 px-2 py-0.5 font-mono text-[10px] font-bold whitespace-nowrap text-slate-950">
                {hoveredTile.level}
              </span>
            )}
          </div>

          {/* Interactive Icon Stack Matrix */}
          <div className={s.tileGrid}>
            {tileGrid.map((tile) => {
              const isCategoryMatch = tile.category === activeTab;
              const isHovered = hoveredTile?.name === tile.name;

              return (
                <motion.button
                  key={tile.name}
                  type="button"
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  onClick={() => {
                    if (tile.category && categories.includes(tile.category)) {
                      setActiveTab(tile.category);
                    }
                  }}
                  onMouseEnter={() => setHoveredTile(tile)}
                  onMouseLeave={() => setHoveredTile(null)}
                  className={`${s.tileBase} ${
                    isHovered
                      ? s.tileHovered
                      : isCategoryMatch
                        ? s.tileMatched
                        : s.tileDefault
                  }`}
                >
                  <span
                    className={`${s.tileIconWrap} ${
                      isHovered || isCategoryMatch
                        ? s.tileIconMatched
                        : s.tileIconIdle
                    }`}
                  >
                    <TechBrandIcon item={tile} className="h-6 w-6" />
                  </span>

                  <span
                    className={`font-mono text-[12px] font-bold tracking-tight ${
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
          </div>
        </motion.div>
      </div>

      {/* Bottom Arrangement: Infinite Tech Stack Marquee */}
      <div className={s.marqueeSection}>
        <p className={s.marqueeHeading}>My Tech Stack</p>

        <div className={s.marqueeMask}>
          <div className={s.marqueeTrack}>
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <div
                key={`${item.label}-${index}`}
                title={item.label}
                className="group flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-[#0b1120]/85 px-4 py-3 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-[#0e172c]"
              >
                <TechBrandIcon
                  item={item}
                  className="h-6 w-6 text-slate-200 transition-transform duration-200 group-hover:scale-110 group-hover:text-cyan-300"
                />
                <span className="text-xs font-semibold whitespace-nowrap text-slate-300 transition-colors group-hover:text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
