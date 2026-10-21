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
import WebShooter from "@/components/ui/WebShooter";
import AskAIModal from "@/components/ui/AskAIModal";
import LeftMarginVisualizer from "@/components/ui/LeftMarginVisualizer";

export default function Home() {
  return (
    <>
      <LeftMarginVisualizer />
      <WebShooter />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <About />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <AskAIModal />
    </>
  );
}
