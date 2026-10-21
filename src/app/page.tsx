import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import ExperienceEducation from "@/components/sections/ExperienceEducation";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import ZapBot from "@/components/ui/ZapBot";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceEducation />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ZapBot />
    </>
  );
}
