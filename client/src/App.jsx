import { useState } from "react";
import { MotionConfig } from "framer-motion";
import AuroraBackground from "./components/common/AuroraBackground";
import HireMeModal from "./components/common/HireMeModal";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import AboutSection from "./components/sections/AboutSection";
import ContactSection from "./components/sections/ContactSection";
import HeroSection from "./components/sections/HeroSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import SkillsSection from "./components/skills/SkillsSection";
import { Toaster } from "sonner";
import ScrollToTopProgress from "./components/common/ScrollToTopProgress";

export default function App() {
  const [hireModalOpen, setHireModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Toaster position="top-right" richColors />
      <div className="relative min-h-screen bg-[#050811] text-slate-100">
        <AuroraBackground />
        <Navbar onOpenHireModal={() => setHireModalOpen(true)} />

        <main>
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
      </div>
      {/* Full-Page Floating Scroll-to-Top Button with Circular Progress Ring */}
      <ScrollToTopProgress />
    </MotionConfig>
  );
}
