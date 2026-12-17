// import { useState } from "react";
// import { MotionConfig } from "framer-motion";
// import AuroraBackground from "./components/common/AuroraBackground";
// import HireMeModal from "./components/common/HireMeModal";
// import Footer from "./components/layout/Footer";
// import Navbar from "./components/layout/Navbar";
// import AboutSection from "./components/sections/AboutSection";
// import ContactSection from "./components/sections/ContactSection";
// import HeroSection from "./components/sections/HeroSection";
// import ProjectsSection from "./components/sections/ProjectsSection";
// import SkillsSection from "./components/skills/SkillsSection";
// import { Toaster } from "sonner";
// import ScrollToTopProgress from "./components/common/ScrollToTopProgress";

// export default function App() {
//   const [hireModalOpen, setHireModalOpen] = useState(false);

//   return (
//     <MotionConfig reducedMotion="user">
//       <Toaster position="top-right" richColors />
//       <div className="relative min-h-screen bg-[#050811] text-slate-100">
//         <AuroraBackground />
//         <Navbar onOpenHireModal={() => setHireModalOpen(true)} />

//         <main>
//           <HeroSection />
//           <AboutSection />
//           <SkillsSection />
//           <ProjectsSection />
//           <ContactSection />
//         </main>

//         <Footer />
//         <HireMeModal
//           isOpen={hireModalOpen}
//           onClose={() => setHireModalOpen(false)}
//         />
//       </div>
//       {/* Full-Page Floating Scroll-to-Top Button with Circular Progress Ring */}
//       <ScrollToTopProgress />
//     </MotionConfig>
//   );
// }
import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { Toaster } from "sonner";

import AuroraBackground from "./components/common/AuroraBackground";
import HireMeModal from "./components/common/HireMeModal";
import PortfolioPreloader from "./components/common/PortfolioPreloader";
import ScrollToTopProgress from "./components/common/ScrollToTopProgress";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import AboutSection from "./components/sections/AboutSection";
import ContactSection from "./components/sections/ContactSection";
import HeroSection from "./components/sections/HeroSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import SkillsSection from "./components/skills/SkillsSection";

const globalTransition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1],
};

export default function App() {
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    if (hireModalOpen || isLoading) {
      lenis.stop();
    } else {
      lenis.start();
    }

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [hireModalOpen, isLoading]);

  return (
    <MotionConfig reducedMotion="user" transition={globalTransition}>
      <Toaster position="top-right" richColors />

      <PortfolioPreloader onComplete={() => setIsLoading(false)} />

      <div className="relative min-h-screen overflow-x-clip bg-[#050811] text-slate-100">
        <AuroraBackground />
        <Navbar onOpenHireModal={() => setHireModalOpen(true)} />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>

        <Footer />

        <HireMeModal
          isOpen={hireModalOpen}
          onClose={() => setHireModalOpen(false)}
        />

        <ScrollToTopProgress />
      </div>
    </MotionConfig>
  );
}
