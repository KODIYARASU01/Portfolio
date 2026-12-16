// import { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   ArrowUpRight,
//   Clock,
//   Github,
//   Linkedin,
//   Mail,
//   MapPin,
//   MessageCircle,
//   Send,
// } from "lucide-react";
// import { portfolioData } from "../../data/portfolioData";
// import {
//   fadeUpSmooth,
//   scaleFadeSmooth,
//   staggerContainer,
// } from "../../utils/motion";
// import SectionHeading from "../common/SectionHeading";

// export default function ContactSection() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     projectType: portfolioData.projectTypes[0],
//     budget: portfolioData.budgetRanges[0],
//     details: "",
//   });

//   const handleChange = (e) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const composeText = () =>
//     `Hello Kodiyarasu,\n\nName: ${form.name || "Not specified"}\nEmail: ${
//       form.email || "Not specified"
//     }\nProject Type: ${form.projectType}\nBudget: ${form.budget}\n\nDetails:\n${
//       form.details || "I would like to connect regarding a project."
//     }`;

//   const sendWhatsApp = () => {
//     const url = `https://wa.me/${portfolioData.whatsappNumber}?text=${encodeURIComponent(
//       composeText(),
//     )}`;
//     window.open(url, "_blank", "noopener,noreferrer");
//   };

//   const sendEmail = () => {
//     const subject = `Portfolio Inquiry: ${form.projectType}`;
//     window.location.href = `mailto:${portfolioData.email}?subject=${encodeURIComponent(
//       subject,
//     )}&body=${encodeURIComponent(composeText())}`;
//   };

//   return (
//     <section
//       id="contact"
//       className="relative z-10 mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8"
//     >
//       <div className="mb-14">
//         <SectionHeading
//           eyebrow="Get In Touch"
//           whiteText="Let's Build"
//           accentText="Together"
//           centered
//         />
//       </div>

//       <motion.div
//         variants={staggerContainer}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.2 }}
//         className="grid grid-cols-1 gap-8 lg:grid-cols-[0.88fr_1.12fr]"
//       >
//         {/* Left Column */}
//         <div className="space-y-4">
//           <motion.div
//             variants={scaleFadeSmooth}
//             className="rounded-3xl border border-white/10 bg-[#0b1120]/85 p-6 backdrop-blur-xl"
//           >
//             <h3 className="font-display text-2xl font-extrabold text-white">
//               Let&apos;s Talk About Your Project
//             </h3>
//             <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
//               I&apos;m a Full Stack MERN Developer focused on delivering secure,
//               scalable web platforms. Whether you need a multi-tenant SaaS
//               product, custom CRM, or full-stack engineer, let&apos;s connect.
//             </p>
//             <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-300">
//               <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
//               {portfolioData.availability}
//             </div>
//           </motion.div>

//           <motion.a
//             variants={fadeUpSmooth}
//             href={`mailto:${portfolioData.email}`}
//             className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b1120]/85 p-4 backdrop-blur-xl transition duration-200 hover:border-cyan-400/45"
//           >
//             <div className="flex items-center gap-3.5">
//               <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
//                 <Mail className="h-4 w-4" />
//               </span>
//               <div>
//                 <p className="text-xs text-slate-500">Email</p>
//                 <p className="text-sm font-semibold text-slate-100">
//                   {portfolioData.email}
//                 </p>
//               </div>
//             </div>
//             <ArrowUpRight className="h-4 w-4 text-slate-500" />
//           </motion.a>

//           <motion.div
//             variants={fadeUpSmooth}
//             className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#0b1120]/85 p-4 backdrop-blur-xl"
//           >
//             <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
//               <MapPin className="h-4 w-4" />
//             </span>
//             <div>
//               <p className="text-xs text-slate-500">Location</p>
//               <p className="text-sm font-semibold text-slate-100">
//                 {portfolioData.location}
//               </p>
//             </div>
//           </motion.div>

//           <motion.div
//             variants={fadeUpSmooth}
//             className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#0b1120]/85 p-4 backdrop-blur-xl"
//           >
//             <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
//               <Clock className="h-4 w-4" />
//             </span>
//             <div>
//               <p className="text-xs text-slate-500">Availability</p>
//               <p className="text-sm font-semibold text-slate-100">
//                 {portfolioData.freelanceStatus}
//               </p>
//             </div>
//           </motion.div>

//           <motion.div
//             variants={fadeUpSmooth}
//             className="rounded-2xl border border-white/10 bg-[#0b1120]/85 p-5 backdrop-blur-xl"
//           >
//             <div className="flex items-center justify-between">
//               <div>
//                 <h4 className="font-display text-sm font-bold text-white">
//                   Connect With Me
//                 </h4>
//                 <p className="text-xs text-slate-400">
//                   Find me on developer & professional platforms
//                 </p>
//               </div>
//               <ArrowUpRight className="h-4 w-4 text-slate-500" />
//             </div>

//             <div className="mt-4 flex items-center gap-3">
//               <a
//                 href={portfolioData.socials.github}
//                 target="_blank"
//                 rel="noreferrer"
//                 aria-label="GitHub"
//                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0e1629] text-slate-300 transition duration-200 hover:border-cyan-400/45 hover:text-cyan-300"
//               >
//                 <Github className="h-4 w-4" />
//               </a>
//               <a
//                 href={portfolioData.socials.linkedin}
//                 target="_blank"
//                 rel="noreferrer"
//                 aria-label="LinkedIn"
//                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0e1629] text-slate-300 transition duration-200 hover:border-violet-400/45 hover:text-violet-300"
//               >
//                 <Linkedin className="h-4 w-4" />
//               </a>
//             </div>
//           </motion.div>
//         </div>

//         {/* Right Column: Message Form */}
//         <motion.div
//           variants={scaleFadeSmooth}
//           className="rounded-3xl border border-white/10 bg-[#0b1120]/85 p-6 backdrop-blur-xl sm:p-8"
//         >
//           <p className="font-mono text-xs font-bold tracking-[0.18em] text-cyan-400 uppercase">
//             Send a Message
//           </p>

//           <form className="mt-6 space-y-5">
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <div>
//                 <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                   Your Name
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={form.name}
//                   onChange={handleChange}
//                   placeholder="John Doe"
//                   className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
//                 />
//               </div>
//               <div>
//                 <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={form.email}
//                   onChange={handleChange}
//                   placeholder="john@example.com"
//                   className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <div>
//                 <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                   Project Type
//                 </label>
//                 <select
//                   name="projectType"
//                   value={form.projectType}
//                   onChange={handleChange}
//                   className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition duration-200 focus:border-cyan-400/60"
//                 >
//                   {portfolioData.projectTypes.map((type) => (
//                     <option key={type} value={type}>
//                       {type}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                   Project Budget
//                 </label>
//                 <select
//                   name="budget"
//                   value={form.budget}
//                   onChange={handleChange}
//                   className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition duration-200 focus:border-cyan-400/60"
//                 >
//                   {portfolioData.budgetRanges.map((range) => (
//                     <option key={range} value={range}>
//                       {range}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                 Project Details
//               </label>
//               <textarea
//                 name="details"
//                 rows={5}
//                 value={form.details}
//                 onChange={handleChange}
//                 placeholder="Tell me about your project, requirements and goals..."
//                 className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
//               />
//             </div>

//             <div className="grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-2">
//               <button
//                 type="button"
//                 onClick={sendWhatsApp}
//                 className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_8px_24px_rgba(6,182,212,0.26)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(6,182,212,0.4)]"
//               >
//                 <MessageCircle className="h-4 w-4" />
//                 Send via WhatsApp
//                 <Send className="h-3.5 w-3.5" />
//               </button>

//               <button
//                 type="button"
//                 onClick={sendEmail}
//                 className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-slate-900 px-5 py-3.5 text-sm font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-300"
//               >
//                 <Mail className="h-4 w-4 text-cyan-400" />
//                 Send via Email
//                 <ArrowUpRight className="h-3.5 w-3.5" />
//               </button>
//             </div>
//           </form>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Radio,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import {
  fadeUpSmooth,
  scaleFadeSmooth,
  smoothEase,
  staggerContainer,
} from "../../utils/motion";
import SectionHeading from "../common/SectionHeading";

import { AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
// Optional: if using `sonner`, you can also call `toast.error(...)` or `toast.success(...)`
import { toast } from "sonner";

const liveSignals = [
  "MERN Stack • React + Node + MongoDB",
  "JWT & Granular RBAC Ready",
  "Razorpay Checkout & Webhooks",
  "Linux VPS • Nginx Reverse Proxy • SSL",
  "Multi-Tenant SaaS & Custom CRMs",
  "Typical Response: Under 2 Hours",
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
    return "Live IST";
  }
}

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: portfolioData.projectTypes[0],
    budget: portfolioData.budgetRanges[0],
    details: "",
  });

  const [istTime, setIstTime] = useState(() => formatIndiaTime());
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIstTime(formatIndiaTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (label, value) => {
    if (!value) return;
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const composeText = () =>
    `Hello ${portfolioData.firstName},\n\nName: ${form.name || "Not specified"}\nEmail: ${
      form.email || "Not specified"
    }\nProject Type: ${form.projectType}\nBudget: ${form.budget}\n\nDetails:\n${
      form.details || "I would like to connect regarding a project."
    }`;
  const [errors, setErrors] = useState({});
  const [toastBanner, setToastBanner] = useState(null);

  useEffect(() => {
    if (!toastBanner) return;
    const timer = setTimeout(() => setToastBanner(null), 3800);
    return () => clearTimeout(timer);
  }, [toastBanner]);
  const defaultBudgetByType = {
    "Portfolio / Personal Website":
      "₹8,000 – ₹18,000 ($100 – $220) • Starter / Portfolio",
    "Static / Landing Page Website":
      "₹18,000 – ₹35,000 ($220 – $420) • Static / Landing / Card",
    "Digital Visiting Card / Microsite":
      "₹18,000 – ₹35,000 ($220 – $420) • Static / Landing / Card",
    "Business Website + Admin Panel":
      "₹35,000 – ₹65,000 ($420 – $800) • Business / API / Small App",
    "REST API & Backend Architecture":
      "₹35,000 – ₹65,000 ($420 – $800) • Business / API / Small App",
    "Full-Stack Web Application":
      "₹65,000 – ₹1,25,000 ($800 – $1,500) • Full-Stack / CRM",
    "Custom CRM / Admin Dashboard":
      "₹65,000 – ₹1,25,000 ($800 – $1,500) • Full-Stack / CRM",
    "Multi-Vendor eCommerce Platform":
      "₹1,25,000+ ($1,500+) • Multi-Tenant / SaaS Platform",
    "Full-Time / Contract Opportunity": "Full-Time / Monthly Retainer",
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "projectType" && defaultBudgetByType[value]
        ? { budget: defaultBudgetByType[value] }
        : {}),
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };
  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setForm((prev) => ({ ...prev, [name]: value }));

  //   // Clear inline error as the user types
  //   if (errors[name]) {
  //     setErrors((prev) => {
  //       const next = { ...prev };
  //       delete next[name];
  //       return next;
  //     });
  //   }
  // };

  const validateForm = () => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name before sending.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.details.trim()) {
      nextErrors.details = "Please add project details or requirements.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setToastBanner({
        type: "error",
        title: "Incomplete form details",
        description:
          "Please fill in the highlighted fields below before sending.",
      });
      return false;
    }

    return true;
  };

  const sendWhatsApp = () => {
    if (!validateForm()) return;

    const url = `https://wa.me/${portfolioData.whatsappNumber}?text=${encodeURIComponent(
      composeText(),
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");

    setToastBanner({
      type: "success",
      title: "Opening WhatsApp",
      description: "Your formatted project brief is ready to send on WhatsApp.",
    });
  };

  const sendEmail = () => {
    if (!validateForm()) return;

    const subject = `Portfolio Inquiry: ${form.projectType}`;
    window.location.href = `mailto:${portfolioData.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(composeText())}`;

    setToastBanner({
      type: "success",
      title: "Opening Mail Client",
      description: `Prepared inquiry email to ${portfolioData.email}.`,
    });
  };
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-7xl overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      {/* Continuous Infinite Ambient Aura */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.12, 0.96, 1],
          opacity: [0.22, 0.38, 0.22],
          rotate: [0, 12, -8, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-16 left-1/2 -z-10 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-sky-500/10 to-violet-600/20 blur-[120px]"
      />

      <div className="mb-10">
        <SectionHeading
          eyebrow="Get In Touch"
          whiteText="Let's Build"
          accentText="Together"
          centered
        />
      </div>

      {/* Continuous Infinite Live Developer Telemetry Marquee */}
      <div className="mb-10 overflow-hidden rounded-2xl border border-white/10 bg-[#070c18]/85 py-2.5 shadow-inner backdrop-blur-xl [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-6"
        >
          {[...liveSignals, ...liveSignals].map((signal, idx) => (
            <div
              key={`${signal}-${idx}`}
              className="flex shrink-0 items-center gap-2 font-mono text-xs text-slate-300"
            >
              <motion.span
                animate={{ scale: [1, 1.35, 1], opacity: [0.65, 1, 0.65] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: idx * 0.25,
                }}
                className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
              />
              <span>{signal}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]"
      >
        {/* Left Column: Live Developer Studio Card & Contact Channels */}
        <div className="space-y-4">
          <motion.div
            variants={scaleFadeSmooth}
            className="group relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#0d1528]/95 to-[#070c18]/95 p-6 shadow-[0_20px_50px_rgba(2,6,23,0.75)] backdrop-blur-2xl"
          >
            {/* Top Shimmer Line */}
            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent" />

            {/* Continuous Rotating Radar Badge on Top-Right */}
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{portfolioData.availability}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-2.5 py-1 font-mono text-[11px] text-cyan-200">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="flex items-center justify-center"
                >
                  <Radio className="h-3.5 w-3.5 text-cyan-400" />
                </motion.span>
                <span>IST {istTime}</span>
              </div>
            </div>

            <h3 className="font-display text-2xl font-extrabold text-white">
              Let&apos;s Talk About Your Project
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              I&apos;m {portfolioData.fullName}, a {portfolioData.roleTitle}{" "}
              with 3+ years of experience delivering multi-tenant SaaS,
              eCommerce, and CRM platforms from React UI to Linux VPS
              deployment.
            </p>

            {/* Live Developer Terminal Status */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/[0.07] bg-[#04070f]/90 px-3.5 py-2.5 font-mono text-[11px]">
              <span className="flex items-center gap-2 text-cyan-300">
                <Terminal className="h-3.5 w-3.5" />
                <span>{portfolioData.brandLogo}</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <Activity className="h-3.5 w-3.5 text-emerald-400" />
                <span>Ready for briefs</span>
              </span>
            </div>
          </motion.div>

          {/* Direct Email Card + One-Click Copy */}
          <motion.div
            variants={fadeUpSmooth}
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0b1120]/85 p-4 backdrop-blur-xl transition-colors duration-200 hover:border-cyan-400/45"
          >
            <a
              href={`mailto:${portfolioData.email}`}
              className="flex min-w-0 flex-1 items-center gap-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <Mail className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-slate-500">Direct Email</p>
                <p className="truncate text-sm font-semibold text-slate-100">
                  {portfolioData.email}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleCopy("email", portfolioData.email)}
                aria-label="Copy email"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              >
                {copiedField === "email" ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
              <a
                href={`mailto:${portfolioData.email}`}
                aria-label="Send email"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:text-cyan-300"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Location & Phone Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <motion.div
              variants={fadeUpSmooth}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b1120]/85 p-4 backdrop-blur-xl transition-colors duration-200 hover:border-cyan-400/35"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="truncate text-sm font-semibold text-slate-100">
                    {portfolioData.location}
                  </p>
                </div>
              </div>
              {portfolioData.phone && (
                <button
                  type="button"
                  onClick={() => handleCopy("phone", portfolioData.phone)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>{portfolioData.phone}</span>
                    </>
                  )}
                </button>
              )}
            </motion.div>

            <motion.div
              variants={fadeUpSmooth}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#0b1120]/85 p-4 backdrop-blur-xl transition-colors duration-200 hover:border-violet-400/35"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-slate-500">Engagement Mode</p>
                <p className="text-sm font-semibold text-slate-100">
                  {portfolioData.freelanceStatus}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Socials Card */}
          <motion.div
            variants={fadeUpSmooth}
            className="rounded-2xl border border-white/10 bg-[#0b1120]/85 p-5 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-display text-sm font-bold text-white">
                  Connect With Me
                </h4>
                <p className="text-xs text-slate-400">
                  Code repositories &amp; professional network
                </p>
              </div>
              <Sparkles className="h-4 w-4 text-cyan-400" />
            </div>

            <div className="mt-4 flex items-center gap-3">
              <motion.a
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={portfolioData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0e1629] text-slate-300 transition-colors duration-200 hover:border-cyan-400/45 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0e1629] text-slate-300 transition-colors duration-200 hover:border-violet-400/45 hover:text-violet-300"
              >
                <Linkedin className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive Project Brief Form */}
        <motion.div
          variants={scaleFadeSmooth}
          className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0b1120]/90 p-6 shadow-[0_22px_60px_rgba(2,6,23,0.75)] backdrop-blur-2xl sm:p-8"
        >
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent" />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-cyan-400 uppercase">
              Send a Project Brief
            </p>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300/90">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Direct Instant Dispatch</span>
            </span>
          </div>

          <form
            className="mt-6 space-y-5"
            onSubmit={(e) => e.preventDefault()}
            noValidate
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Your Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Alex Rivera"
                  className={`w-full rounded-sm border bg-[#060a14]/95 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 ${
                    errors.name
                      ? "border-rose-500/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20"
                      : "border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                  }`}
                />
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </motion.p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="alex@company.com"
                  className={`w-full rounded-sm border bg-[#060a14]/95 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 ${
                    errors.email
                      ? "border-rose-500/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20"
                      : "border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                  }`}
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </motion.p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Project Type
                </label>
                <select
                  name="projectType"
                  value={form.projectType}
                  onChange={handleChange}
                  className="w-full rounded-sm border border-white/10 bg-[#060a14]/95 px-4 py-3 text-sm text-slate-100 outline-none transition duration-200 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                >
                  {portfolioData.projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#0b1120]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Project Budget
                </label>
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full rounded-sm border border-white/10 bg-[#060a14]/95 px-4 py-3 text-sm text-slate-100 outline-none transition duration-200 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                >
                  {portfolioData.budgetRanges.map((range) => (
                    <option key={range} value={range} className="bg-[#0b1120]">
                      {range}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Project Details &amp; Timeline{" "}
                <span className="text-rose-400">*</span>
              </label>
              <textarea
                name="details"
                rows={5}
                value={form.details}
                onChange={handleChange}
                aria-invalid={Boolean(errors.details)}
                placeholder="Share your goals, key features (auth, payments, multi-tenant roles, custom domains), and target launch timeline..."
                className={`w-full rounded-sm border bg-[#060a14]/95 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 ${
                  errors.details
                    ? "border-rose-500/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20"
                    : "border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                }`}
              />
              {errors.details && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.details}</span>
                </motion.p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-2">
              {/* Continuous Shimmer WhatsApp CTA */}
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={sendWhatsApp}
                className="group/wa relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_8px_26px_rgba(6,182,212,0.3)] transition-shadow duration-200 hover:shadow-[0_12px_34px_rgba(6,182,212,0.5)]"
              >
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ["-120%", "220%"] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    repeatDelay: 1.2,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
                <MessageCircle className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Send via WhatsApp</span>
                <Send className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover/wa:translate-x-0.5" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={sendEmail}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-cyan-400/35 bg-[#0e172c] px-5 py-3.5 text-sm font-semibold text-slate-100 transition-colors duration-200 hover:border-cyan-400 hover:bg-[#13203d] hover:text-cyan-300"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                <span>Send via Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.button>
            </div>

            {/* Sonner-Style Toast Popup */}
            <AnimatePresence>
              {toastBanner && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  role="status"
                  className={`fixed right-4 bottom-5 left-4 z-50 mx-auto max-w-sm rounded-2xl border p-4 shadow-[0_20px_50px_rgba(2,6,23,0.92)] backdrop-blur-2xl sm:right-6 sm:left-auto ${
                    toastBanner.type === "error"
                      ? "border-rose-500/40 bg-[#120a12]/95 text-rose-100"
                      : "border-emerald-400/35 bg-[#081318]/95 text-emerald-50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {toastBanner.type === "error" ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold tracking-wide">
                        {toastBanner.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {toastBanner.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setToastBanner(null)}
                      aria-label="Close toast"
                      className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
}
