"use client";

import { useState, useEffect } from "react";
import { Download, Menu, X, Sparkles, ArrowUpRight } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Active section detection
      const sections = ["hero", "about", "skills", "experience", "projects", "education", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (target: Element) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-[#07080F]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand logo / Name */}
        <a
          href="#"
          onClick={(e) => handleScrollTo(e, "#")}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7CF2D4]/20 via-[#A98BFF]/20 to-transparent border border-white/15 flex items-center justify-center overflow-hidden group-hover:border-[#7CF2D4]/50 transition-colors">
            <span className="font-bold text-xs tracking-wider text-[#7CF2D4] group-hover:scale-110 transition-transform">
              AI
            </span>
            <div className="absolute inset-0 bg-[#7CF2D4]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-[#F4F6FF] group-hover:text-[#7CF2D4] transition-colors flex items-center gap-1.5 font-heading">
              MD. ASIF IQBAL
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7CF2D4] animate-pulse" />
            </div>
            <p className="text-[11px] text-[#C9CEE0]/80 tracking-wide font-sans">
              Software Engineer
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#14182C]/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? "text-[#7CF2D4] bg-[#7CF2D4]/10 shadow-[0_0_12px_rgba(124,242,212,0.15)]"
                    : "text-[#C9CEE0] hover:text-[#F4F6FF] hover:bg-white/5"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-0.5 bg-[#7CF2D4] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Resume & CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={RESUME_DATA.personal.social.resumePdf}
            download="Md_Asif_Iqbal_CV.pdf"
            className="flex items-center gap-1.5 text-xs font-medium text-[#C9CEE0] hover:text-[#7CF2D4] px-3 py-2 rounded-lg border border-white/10 hover:border-[#7CF2D4]/40 hover:bg-[#7CF2D4]/5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "#contact")}
            className="group relative inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#07080F] bg-gradient-to-r from-[#7CF2D4] to-[#A98BFF] rounded-lg shadow-[0_0_20px_rgba(124,242,212,0.3)] hover:shadow-[0_0_25px_rgba(169,139,255,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg bg-[#14182C]/80 border border-white/10 text-[#F4F6FF] hover:text-[#7CF2D4] focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[60px] bg-[#07080F]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6 shadow-2xl flex flex-col gap-4 animate-in slide-in-from-top-4 duration-200">
          <div className="flex items-center gap-2 pb-3 border-b border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#7CF2D4] animate-pulse" />
            <span className="text-xs text-[#C9CEE0]">Dhaka, BD (Available for work)</span>
          </div>

          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="px-3 py-2.5 text-sm font-medium text-[#C9CEE0] hover:text-[#7CF2D4] hover:bg-white/5 rounded-lg transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-xs text-white/30">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <a
              href={RESUME_DATA.personal.social.resumePdf}
              download="Md_Asif_Iqbal_CV.pdf"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-white/15 text-xs font-semibold text-[#F4F6FF] hover:border-[#7CF2D4]/40"
            >
              <Download className="w-4 h-4 text-[#7CF2D4]" />
              Download Resume (PDF)
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-gradient-to-r from-[#7CF2D4] to-[#A98BFF] text-xs font-bold text-[#07080F]"
            >
              <Sparkles className="w-4 h-4" />
              Get In Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
