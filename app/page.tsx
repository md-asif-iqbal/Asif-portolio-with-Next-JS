import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import TechMarquee from "@/components/ui/TechMarquee";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* 1. HERO */}
      <Hero />

      {/* VELOCITY-REACTIVE TECH MARQUEE */}
      <TechMarquee />

      {/* 2. ABOUT */}
      <About />
      <SectionDivider />

      {/* 3. SKILLS */}
      <Skills />
      <SectionDivider />

      {/* 4. EXPERIENCE */}
      <Experience />
      <SectionDivider />

      {/* 5. PROJECTS */}
      <Projects />
      <SectionDivider />

      {/* 6. EDUCATION & ACHIEVEMENTS */}
      <Education />
      <SectionDivider />

      {/* 7. CONTACT */}
      <Contact />
    </div>
  );
}
