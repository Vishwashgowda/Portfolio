import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import AskAIModal from "@/components/ui/AskAIModal";
import LampThemeSwitch from "@/components/ui/LampThemeSwitch";
import SectionRail from "@/components/ui/SectionRail";
import SpotlightTracker from "@/components/ui/SpotlightTracker";
import CustomCursor from "@/components/ui/CustomCursor";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <SpotlightTracker />
      <CustomCursor />
      <Navbar />
      <SectionRail />
      <LampThemeSwitch />
      <main className="relative">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <AskAIModal />
    </div>
  );
}
