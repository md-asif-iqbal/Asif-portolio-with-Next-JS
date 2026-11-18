import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* 1. HERO */}
      <Hero />

      {/* 2. ABOUT */}
      <About />

      {/* 3. SKILLS */}
      <Skills />

      {/* 4. EXPERIENCE */}
      <Experience />

      {/* 5. PROJECTS */}
      <Projects />

      {/* 6. EDUCATION & ACHIEVEMENTS */}
      <Education />

      {/* 7. CONTACT */}
      <Contact />
    </div>
  );
}
