export const skillsStyles = {
  section: "relative z-10 mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8",

  layoutGrid:
    "mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.12fr] lg:items-start lg:gap-10",

  // Left Panel: Category Selector + Proficiency Bars
  leftPanel:
    "rounded-3xl border border-white/10 bg-[#0b1120]/85 p-5 shadow-[0_18px_48px_rgba(2,6,23,0.6)] backdrop-blur-xl sm:p-6",
  tabList: "grid grid-cols-2 sm:grid-cols-3 gap-2",
  tabBase:
    "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200",
  tabActive: "text-slate-950",
  tabInactive:
    "border border-white/10 bg-[#070b14]/85 text-slate-400 hover:border-cyan-400/40 hover:text-slate-100",
  tabActiveIndicator:
    "absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 shadow-[0_4px_20px_rgba(6,182,212,0.35)]",

  statusBar:
    "mt-5 flex items-center justify-between gap-3 rounded-sm border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5",
  statusIconBox:
    "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  statusBadge:
    "rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-bold whitespace-nowrap text-cyan-300",

  barsContainer: "mt-6 space-y-8",
  barTrack: "h-3 w-full overflow-hidden rounded-full bg-white/[0.06] p-[1px]",
  barFill:
    "h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.45)]",

  // Right Panel: Inspector Strip + Tech Matrix
  rightPanel: "space-y-4",
  inspectorBar:
    "flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b1120]/80 px-4 py-2.5 backdrop-blur-xl",
  tileGrid:
    "grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-5 xl:grid-cols-5",
  tileBase:
    "group relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border p-2.5 text-center backdrop-blur-md transition-colors duration-200",
  tileMatched:
    "border-cyan-400/40 bg-[#0e172c]/95 shadow-[0_8px_24px_rgba(6,182,212,0.12)]",
  tileDefault:
    "border-white/[0.08] bg-[#080d1a]/80 opacity-65 hover:border-white/20 hover:opacity-100",
  tileHovered:
    "border-cyan-400 bg-cyan-400/15 opacity-100 shadow-[0_0_26px_rgba(6,182,212,0.3)]",
  tileIconWrap:
    "mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl border transition-all duration-200",
  tileIconMatched:
    "border-cyan-400/40 bg-cyan-400/15 text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.22)]",
  tileIconIdle:
    "border-white/[0.08] bg-white/[0.03] text-slate-400 group-hover:text-cyan-300",

  // Bottom Marquee
  marqueeSection: "mt-16 sm:mt-20",
  marqueeHeading:
    "mb-6 text-center font-mono text-[11px] font-semibold tracking-[0.24em] text-slate-500 uppercase",
  marqueeMask:
    "relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
  marqueeTrack: "animate-marquee flex w-max gap-3.5",
  marqueeChip:
    "group flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-[#0b1120]/90 px-4 py-2.5 backdrop-blur-md transition-colors duration-200 hover:border-cyan-400/45 hover:bg-[#0e172c]",
  marqueeIconBox:
    "flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-transform duration-200 group-hover:scale-105",
};
