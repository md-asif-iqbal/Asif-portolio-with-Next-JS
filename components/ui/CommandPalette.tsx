"use client";

import { useEffect, useState } from "react";
import {
  Search,
  ArrowRight,
  Download,
  Mail,
  Phone,
  FileText,
  Compass,
  X,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";

interface CommandItem {
  id: string;
  label: string;
  category: "Navigation" | "Action" | "Social";
  action: () => void;
  icon: React.ElementType;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: Element) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsOpen(false);
  };

  const commands: CommandItem[] = [
    { id: "hero", label: "Jump to Hero", category: "Navigation", action: () => scrollTo("hero"), icon: Compass },
    { id: "about", label: "Jump to About", category: "Navigation", action: () => scrollTo("about"), icon: Compass },
    { id: "skills", label: "Jump to Skills", category: "Navigation", action: () => scrollTo("skills"), icon: Compass },
    { id: "experience", label: "Jump to Experience", category: "Navigation", action: () => scrollTo("experience"), icon: Compass },
    { id: "projects", label: "Jump to Projects", category: "Navigation", action: () => scrollTo("projects"), icon: Compass },
    { id: "education", label: "Jump to Education", category: "Navigation", action: () => scrollTo("education"), icon: Compass },
    { id: "contact", label: "Jump to Contact", category: "Navigation", action: () => scrollTo("contact"), icon: Compass },
    {
      id: "resume",
      label: "Download Full Resume (PDF)",
      category: "Action",
      action: () => {
        setIsOpen(false);
        window.open(RESUME_DATA.personal.social.resumePdf, "_blank");
      },
      icon: Download,
    },
    {
      id: "email",
      label: `Copy Email (${RESUME_DATA.personal.email})`,
      category: "Action",
      action: () => copyToClipboard(RESUME_DATA.personal.email),
      icon: Mail,
    },
    {
      id: "phone",
      label: `Copy Phone (${RESUME_DATA.personal.phone})`,
      category: "Action",
      action: () => copyToClipboard(RESUME_DATA.personal.phone),
      icon: Phone,
    },
    {
      id: "github",
      label: "Open GitHub Profile",
      category: "Social",
      action: () => {
        setIsOpen(false);
        window.open(RESUME_DATA.personal.social.github, "_blank");
      },
      icon: FileText,
    },
    {
      id: "linkedin",
      label: "Open LinkedIn Profile",
      category: "Social",
      action: () => {
        setIsOpen(false);
        window.open(RESUME_DATA.personal.social.linkedin, "_blank");
      },
      icon: FileText,
    },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const filtered = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[200] flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#101528] border border-white/20 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-[#0A0F1C]">
          <Search className="w-5 h-5 text-[#7CF2D4]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent text-sm text-[#F4F6FF] placeholder-[#D5DAEA]/50 focus:outline-none"
          />
          <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/10 border border-white/15 text-[10px] font-mono text-[#D5DAEA]">
            ESC
          </kbd>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close command palette"
            className="p-1 rounded-lg text-[#D5DAEA] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-white/5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#D5DAEA]/60">
              No matching commands found.
            </div>
          ) : (
            filtered.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 text-left text-xs transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-[#7CF2D4] group-hover:scale-110 transition-transform">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-medium text-[#F4F6FF]">
                      {cmd.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-[#7CF2D4] px-2 py-0.5 rounded bg-white/5 border border-white/10">
                      {cmd.category}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-white/40 group-hover:text-[#7CF2D4] group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-white/10 bg-[#07080F]/90 flex items-center justify-between text-[11px] text-[#D5DAEA]/60 font-mono">
          <span>MD. ASIF IQBAL // Command Palette</span>
          <span>Press ↑↓ to browse, Enter to select</span>
        </div>
      </div>
    </div>
  );
}
