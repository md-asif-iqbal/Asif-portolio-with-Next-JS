"use client";

import { useState, useEffect } from "react";
import { Download, Menu, X, ArrowUpRight, Search, Send } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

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

  // Lock body scroll and listen for Escape key when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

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

  const openCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", metaKey: true, bubbles: true })
    );
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-16 flex items-center ${
          scrolled
            ? "bg-[#07080F]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
            : "bg-[#07080F]/80 backdrop-blur-md border-b border-white/5 lg:bg-transparent lg:border-none"
        }`}
        style={{
          paddingTop: "env(safe-area-inset-top, 0px)",
        }}
      >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand logo / Name */}
        <a
          href="#"
          onClick={(e) => handleScrollTo(e, "#")}
          className="group flex items-center gap-2.5 text-left focus:outline-none min-h-[44px]"
        >
          <div className="relative w-9 h-9 rounded-xl bg-[#101528] border border-white/15 flex items-center justify-center overflow-hidden group-hover:border-[#7CF2D4]/50 transition-colors">
            <span className="font-bold text-xs tracking-wider text-[#7CF2D4] font-mono group-hover:scale-110 transition-transform">
              AI
            </span>
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-[#F4F6FF] group-hover:text-[#7CF2D4] transition-colors flex items-center gap-1.5 font-heading">
              MD. ASIF IQBAL
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7CF2D4] animate-pulse" />
            </div>
            <p className="text-[11px] text-[#D5DAEA]/80 tracking-wide font-sans">
              Software Engineer
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links (>= 1024px untouched) */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#101528]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-lg">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`relative px-3.5 py-2 text-xs font-medium rounded-full min-h-[38px] flex items-center transition-all duration-200 ${
                  isActive
                    ? "text-[#7CF2D4] bg-[#7CF2D4]/10 shadow-[0_0_12px_rgba(124,242,212,0.15)]"
                    : "text-[#D5DAEA] hover:text-[#F4F6FF] hover:bg-white/5"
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

        {/* Desktop Right Actions (>= 1024px untouched) */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={openCommandPalette}
            className="flex items-center gap-2 px-3 py-2 min-h-[44px] rounded-xl border border-white/10 bg-white/5 text-xs text-[#D5DAEA] hover:text-[#F4F6FF] hover:border-white/25 transition-all cursor-pointer"
            aria-label="Open command palette"
          >
            <Search className="w-3.5 h-3.5 text-[#7CF2D4]" />
            <kbd className="px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-[10px] font-mono text-[#D5DAEA]">
              ⌘K
            </kbd>
          </button>

          <a
            href={RESUME_DATA.personal.social.resumePdf}
            download="Md_Asif_Iqbal_CV.pdf"
            className="flex items-center gap-1.5 text-xs font-medium text-[#D5DAEA] hover:text-[#7CF2D4] px-3.5 py-2 min-h-[44px] rounded-xl border border-white/10 hover:border-[#7CF2D4]/40 hover:bg-[#7CF2D4]/5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "#contact")}
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] text-xs font-semibold text-[#07080F] bg-[#7CF2D4] border-2 border-[#7CF2D4] rounded-xl shadow-[0_0_16px_rgba(124,242,212,0.25)] hover:-translate-y-0.5 hover:bg-[#8FF6DC] transition-all"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile / Tablet Hamburger & Search (< 1024px) */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="p-2.5 min-h-[44px] min-w-[44px] rounded-xl bg-[#101528] border border-white/10 text-[#D5DAEA] flex items-center justify-center cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#7CF2D4]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            className="p-2.5 min-h-[44px] min-w-[44px] rounded-xl bg-[#101528] border border-white/10 text-[#F4F6FF] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#7CF2D4]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>

    {/* Mobile Full-Screen Menu Panel (Sibling to header, unaffected by backdrop-filter) */}
    {mobileMenuOpen && (
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-[#07080F]/98 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200"
        style={{
          top: "4rem",
          minHeight: "calc(100dvh - 4rem)",
          paddingTop: "1.5rem",
          paddingLeft: "max(1.5rem, env(safe-area-inset-left, 0px))",
          paddingRight: "max(1.5rem, env(safe-area-inset-right, 0px))",
          paddingBottom: "max(2rem, env(safe-area-inset-bottom, 0px))",
        }}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-3 border-b border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#7CF2D4] animate-pulse" />
            <span className="text-xs text-[#D5DAEA] font-mono">Dhaka, Bangladesh · Available for Hire</span>
          </div>

          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`px-4 py-3.5 min-h-[48px] text-base font-semibold rounded-xl transition-all flex items-center justify-between border ${
                    isActive
                      ? "text-[#7CF2D4] bg-[#7CF2D4]/10 border-[#7CF2D4]/30 font-bold"
                      : "text-[#F4F6FF] hover:text-[#7CF2D4] hover:bg-white/5 border-transparent hover:border-white/10"
                  }`}
                >
                  <span>{link.name}</span>
                  <span className={`text-xs font-mono ${isActive ? "text-[#7CF2D4]" : "text-[#7CF2D4]/70"}`}>→</span>
                </a>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col gap-3 pb-6">
          <a
            href={RESUME_DATA.personal.social.resumePdf}
            download="Md_Asif_Iqbal_CV.pdf"
            className="flex items-center justify-center gap-2 w-full py-3.5 min-h-[48px] rounded-xl border border-white/20 text-sm font-semibold text-[#F4F6FF] bg-[#101528] active:scale-95 transition-transform"
          >
            <Download className="w-4 h-4 text-[#7CF2D4]" />
            Download Resume (PDF)
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "#contact")}
            className="flex items-center justify-center gap-2 w-full py-3.5 min-h-[48px] rounded-xl bg-[#7CF2D4] border-2 border-[#7CF2D4] text-sm font-bold text-[#07080F] shadow-[0_0_16px_rgba(124,242,212,0.25)] hover:bg-[#8FF6DC] active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
            Get In Touch
          </a>
        </div>
      </div>
    )}
  </>
);
}
