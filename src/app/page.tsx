import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import About from "@/components/sections/About";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import LampThemeSwitch from "@/components/ui/LampThemeSwitch";
import AskAIModal from "@/components/ui/AskAIModal";
import SpotlightTracker from "@/components/ui/SpotlightTracker";
import CoffeeCup from "@/components/ui/CoffeeCup";

export default function Home() {
  return (
    <>
      <SpotlightTracker />
      <CoffeeCup />
      <LampThemeSwitch />
      <Navbar />
      <main className="relative z-10">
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
    </>
  );
}
