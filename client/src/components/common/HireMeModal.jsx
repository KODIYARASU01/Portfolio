// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Mail, MessageCircle, Phone, Send, Sparkles, X } from "lucide-react";
// import { portfolioData } from "../../data/portfolioData";
// import { smoothEase } from "../../utils/motion";

// export default function HireMeModal({ isOpen, onClose }) {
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

//   const buildMessage = () =>
//     `Hi Kodiyarasu,\n\nName: ${form.name || "Not specified"}\nEmail: ${
//       form.email || "Not specified"
//     }\nProject Type: ${form.projectType}\nBudget: ${form.budget}\n\nDetails:\n${
//       form.details || "Looking to discuss a project or full-stack opportunity."
//     }`;

//   const handleWhatsApp = (e) => {
//     e.preventDefault();
//     const url = `https://wa.me/${portfolioData.whatsappNumber}?text=${encodeURIComponent(
//       buildMessage(),
//     )}`;
//     window.open(url, "_blank", "noopener,noreferrer");
//   };

//   const handleEmail = (e) => {
//     e.preventDefault();
//     const subject = `Project Inquiry (${form.projectType}) — ${
//       form.name || "Portfolio Visitor"
//     }`;
//     const mailto = `mailto:${portfolioData.email}?subject=${encodeURIComponent(
//       subject,
//     )}&body=${encodeURIComponent(buildMessage())}`;
//     window.location.href = mailto;
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.25 }}
//           onClick={onClose}
//           className="fixed  inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-0 backdrop-blur-md"
//         >
//           <motion.div
//             initial={{ opacity: 0, scale: 0.94, y: 22 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.95, y: 16 }}
//             transition={{ duration: 0.34, ease: smoothEase }}
//             onClick={(e) => e.stopPropagation()}
//             className="relative w-full max-w-2xl rounded-3xl border border-cyan-400/25 bg-[#0b1120]/95 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-8"
//           >
//             <button
//               onClick={onClose}
//               aria-label="Close modal"
//               className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition duration-200 hover:border-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
//             >
//               <X className="h-4 w-4" />
//             </button>

//             <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-cyan-400 uppercase">
//               <Sparkles className="h-3.5 w-3.5" />
//               Let&apos;s Work Together
//             </span>
//             <h3 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
//               Let&apos;s Build Something{" "}
//               <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
//                 Remarkable.
//               </span>
//             </h3>
//             <p className="mt-1.5 text-sm text-slate-400">
//               Have a project or role in mind? Fill out the details below and
//               connect directly via WhatsApp or Email.
//             </p>

//             <form className="mt-6 space-y-4">
//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                     Your Name
//                   </label>
//                   <input
//                     type="text"
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                     placeholder="John Doe"
//                     className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
//                   />
//                 </div>
//                 <div>
//                   <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     placeholder="john@example.com"
//                     className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                     Project Type
//                   </label>
//                   <select
//                     name="projectType"
//                     value={form.projectType}
//                     onChange={handleChange}
//                     className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition duration-200 focus:border-cyan-400/60"
//                   >
//                     {portfolioData.projectTypes.map((type) => (
//                       <option key={type} value={type}>
//                         {type}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                     Project Budget
//                   </label>
//                   <select
//                     name="budget"
//                     value={form.budget}
//                     onChange={handleChange}
//                     className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition duration-200 focus:border-cyan-400/60"
//                   >
//                     {portfolioData.budgetRanges.map((range) => (
//                       <option key={range} value={range}>
//                         {range}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-1.5 block text-xs font-medium text-slate-300">
//                   Project Details
//                 </label>
//                 <textarea
//                   name="details"
//                   rows={3}
//                   value={form.details}
//                   onChange={handleChange}
//                   placeholder="Tell me about your product goals, timeline, or role..."
//                   className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
//                 />
//               </div>

//               <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
//                 <button
//                   type="button"
//                   onClick={handleWhatsApp}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-3 text-sm font-bold text-slate-950 shadow-[0_8px_24px_rgba(6,182,212,0.28)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(6,182,212,0.42)]"
//                 >
//                   <MessageCircle className="h-4 w-4" />
//                   Send via WhatsApp
//                   <Send className="h-3.5 w-3.5" />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleEmail}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-300"
//                 >
//                   <Mail className="h-4 w-4 text-cyan-400" />
//                   Send via Email
//                 </button>
//               </div>
//             </form>

//             <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-400">
//               <span className="inline-flex items-center gap-2">
//                 <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
//                 {portfolioData.freelanceStatus}
//               </span>
//               <div className="flex items-center gap-4 font-mono">
//                 <span>{portfolioData.email}</span>
//                 <span className="inline-flex items-center gap-1 text-slate-300">
//                   <Phone className="h-3 w-3 text-cyan-400" />
//                   {portfolioData.phone}
//                 </span>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Eye,
  Mail,
  MessageCircle,
  Phone,
  Radio,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { smoothEase } from "../../utils/motion";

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

function getIstTime() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "IST";
  }
}

export default function HireMeModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: portfolioData.projectTypes[0],
    budget: portfolioData.budgetRanges[0],
    details: "",
  });

  const [errors, setErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [toast, setToast] = useState(null);
  const [istTime, setIstTime] = useState(() => getIstTime());

  useEffect(() => {
    if (!isOpen) return;
    setIstTime(getIstTime());
    const interval = setInterval(() => setIstTime(getIstTime()), 15000);

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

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

  const buildMessage = () =>
    `Hi ${portfolioData.firstName},\n\nName: ${form.name.trim() || "Not specified"}\nEmail: ${
      form.email.trim() || "Not specified"
    }\nProject Type: ${form.projectType}\nBudget: ${form.budget}\n\nDetails:\n${
      form.details.trim() ||
      "Looking to discuss a project or full-stack opportunity."
    }`;

  const validate = () => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.details.trim()) {
      nextErrors.details = "Briefly share your project scope, goals, or role.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setToast({
        type: "error",
        title: "Missing required details",
        message: "Please complete the highlighted fields before sending.",
      });
      return false;
    }

    return true;
  };

  const handleCopyBrief = () => {
    navigator.clipboard?.writeText(buildMessage());
    setCopiedBrief(true);
    setToast({
      type: "success",
      title: "Brief copied to clipboard",
      message: "Ready to paste into WhatsApp, Slack, or email.",
    });
    setTimeout(() => setCopiedBrief(false), 2000);
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const url = `https://wa.me/${portfolioData.whatsappNumber}?text=${encodeURIComponent(
      buildMessage(),
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");

    setToast({
      type: "success",
      title: "Opening WhatsApp",
      message: "Your structured engineering brief is pre-filled.",
    });
  };

  const handleEmail = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = `Project Inquiry (${form.projectType}) — ${form.name.trim()}`;
    const mailto = `mailto:${portfolioData.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(buildMessage())}`;
    window.location.href = mailto;

    setToast({
      type: "success",
      title: "Opening Mail Client",
      message: `Prepared inquiry draft for ${portfolioData.email}.`,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 px-0 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:px-3"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.34, ease: smoothEase }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[100dvh] w-full max-w-3xl overflow-hidden overflow-y-auto rounded-none sm:rounded-3xl border border-cyan-400/25 bg-[#090f1d]/95 px-3 shadow-[0_28px_90px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-4"
          >
            {/* Top Glowing Accent Rim */}
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/55 to-transparent" />

            {/* Sticky Top Bar Inside Modal so Close Button Never Clips */}
            <div className="sticky top-0 z-20 -mx-5 -mt-0 mb-4 flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#090f1d]/95 px-5 py-3.5 backdrop-blur-xl sm:-mx-7 sm:-mt-0 sm:px-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-cyan-400 uppercase">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{portfolioData.brandLogo}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  <span>Live • IST {istTime}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPreview((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <Eye className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{showPreview ? "Form" : "Preview"}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-slate-300 transition duration-200 hover:border-rose-400/50 hover:bg-rose-500/20 hover:text-rose-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Heading */}
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-violet-300 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                Senior Full-Stack Engineering Inquiry
              </span>
              <h3 className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                Let&apos;s Build Something{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                  Scalable &amp; Real.
                </span>
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                From lightweight portfolios and landing pages to multi-tenant
                SaaS, custom CRMs, and VPS deployments—send your brief directly
                via WhatsApp or Email.
              </p>
            </div>

            {showPreview ? (
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
                    Formatted Payload Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-200 transition hover:bg-cyan-400/20"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#050811] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-slate-300">
                  {buildMessage()}
                </pre>
              </div>
            ) : (
              <form
                className="mt-5 space-y-4"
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
                      placeholder="Alex Rivera"
                      className={`w-full rounded-sm border bg-[#060a14]/95 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 ${
                        errors.name
                          ? "border-rose-500/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20"
                          : "border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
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
                      placeholder="alex@company.com"
                      className={`w-full rounded-sm border bg-[#060a14]/95 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 ${
                        errors.email
                          ? "border-rose-500/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20"
                          : "border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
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
                      className="w-full rounded-sm border border-white/10 bg-[#060a14]/95 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition duration-200 focus:border-cyan-400/60"
                    >
                      {portfolioData.projectTypes.map((type) => (
                        <option
                          key={type}
                          value={type}
                          className="bg-[#0b1120]"
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Estimated Budget
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full rounded-sm border border-white/10 bg-[#060a14]/95 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition duration-200 focus:border-cyan-400/60"
                    >
                      {portfolioData.budgetRanges.map((range) => (
                        <option
                          key={range}
                          value={range}
                          className="bg-[#0b1120]"
                        >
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
                    rows={3}
                    value={form.details}
                    onChange={handleChange}
                    placeholder="Share scope, key features (auth, payments, RBAC, custom domain, VPS), or role details..."
                    className={`w-full rounded-sm border bg-[#060a14]/95 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition duration-200 ${
                      errors.details
                        ? "border-rose-500/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20"
                        : "border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                    }`}
                  />
                  {errors.details && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.details}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleWhatsApp}
                    className="group/wa relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-4 py-3 text-sm font-bold text-slate-950 shadow-[0_8px_24px_rgba(6,182,212,0.28)] transition-shadow hover:shadow-[0_12px_30px_rgba(6,182,212,0.45)]"
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: ["-130%", "230%"] }}
                      transition={{
                        duration: 3.4,
                        repeat: Infinity,
                        repeatDelay: 1.4,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                    <MessageCircle className="relative z-10 h-4 w-4" />
                    <span className="relative z-10">Send via WhatsApp</span>
                    <Send className="relative z-10 h-3.5 w-3.5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleEmail}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-cyan-400/30 bg-[#0e172c] px-4 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400 hover:text-cyan-300"
                  >
                    <Mail className="h-4 w-4 text-cyan-400" />
                    <span>Send via Email</span>
                  </motion.button>
                </div>
              </form>
            )}

            {/* Footer Telemetry Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Radio className="h-3.5 w-3.5 text-emerald-400" />
                <span>{portfolioData.freelanceStatus}</span>
              </span>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                <span className="truncate">{portfolioData.email}</span>
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <Phone className="h-3 w-3 text-cyan-400" />
                  {portfolioData.phone}
                </span>
              </div>
            </div>

            {/* Sonner-Style Toast Popup */}
            <AnimatePresence>
              {toast && (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  role="status"
                  className={`fixed right-4 bottom-5 left-4 z-50 mx-auto max-w-sm rounded-2xl border p-3.5 shadow-[0_20px_50px_rgba(2,6,23,0.92)] backdrop-blur-2xl sm:right-6 sm:left-auto ${
                    toast.type === "error"
                      ? "border-rose-500/40 bg-[#140a12]/95 text-rose-100"
                      : "border-emerald-400/35 bg-[#071419]/95 text-emerald-50"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {toast.type === "error" ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold">{toast.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-300">
                        {toast.message}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
