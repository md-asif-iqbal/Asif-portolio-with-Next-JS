"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  Globe,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import TiltCard from "@/components/ui/TiltCard";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  );
}

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error" | null;
    text: string;
  }>({ type: null, text: "" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RESUME_DATA.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ type: null, text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      // Success
      setStatusMessage({
        type: "success",
        text: "Your message has been sent successfully! I will reply within 24 hours.",
      });

      // Confetti burst
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#7CF2D4", "#A98BFF", "#FF8A5B"],
      });

      // Reset form
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong. Please email me directly.";
      setStatusMessage({
        type: "error",
        text: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14182C] border border-[#7CF2D4]/30 text-xs font-semibold text-[#7CF2D4] mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>START A CONVERSATION</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight font-heading mb-4 text-[#F4F6FF]"
        >
          Let&apos;s build something that{" "}
          <span className="text-gradient">defies gravity.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#C9CEE0] font-sans"
        >
          Have a project in mind, an engineering role to fill, or want to discuss scalable architecture? Drop a note below.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Direct Contacts & Social Links (5 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5 space-y-6"
        >
          <TiltCard
            floatingAnimation="slight"
            className="p-6 sm:p-8 border border-white/10 bg-[#14182C]/85 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold font-heading text-[#F4F6FF] mb-2">
                Direct Contact Coordinates
              </h3>
              <p className="text-xs sm:text-sm text-[#C9CEE0] font-sans leading-relaxed">
                Feel free to email, call, or connect across professional networks.
              </p>
            </div>

            {/* Email Card with One-Click Copy */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#7CF2D4]/10 border border-[#7CF2D4]/30 flex items-center justify-center text-[#7CF2D4]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-[#C9CEE0]/70 uppercase">
                    Email Address
                  </div>
                  <a
                    href={`mailto:${RESUME_DATA.personal.email}`}
                    className="text-sm font-semibold text-[#F4F6FF] hover:text-[#7CF2D4] transition-colors"
                  >
                    {RESUME_DATA.personal.email}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#C9CEE0] hover:text-[#7CF2D4] transition-colors"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-[#7CF2D4]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#A98BFF]/10 border border-[#A98BFF]/30 flex items-center justify-center text-[#A98BFF]">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono text-[#C9CEE0]/70 uppercase">
                  Mobile / WhatsApp
                </div>
                <a
                  href={`tel:${RESUME_DATA.personal.phone.replace(/\s+/g, "")}`}
                  className="text-sm font-semibold text-[#F4F6FF] hover:text-[#A98BFF] transition-colors"
                >
                  {RESUME_DATA.personal.phone}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FF8A5B]/10 border border-[#FF8A5B]/30 flex items-center justify-center text-[#FF8A5B]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono text-[#C9CEE0]/70 uppercase">
                  Location
                </div>
                <div className="text-sm font-semibold text-[#F4F6FF]">
                  {RESUME_DATA.personal.address}
                </div>
              </div>
            </div>

            {/* Social Network Profiles */}
            <div className="pt-4 border-t border-white/10">
              <div className="text-xs font-mono text-[#C9CEE0]/70 uppercase mb-3">
                Professional Networks
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={RESUME_DATA.personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-[#F4F6FF] hover:border-[#7CF2D4]/50 hover:text-[#7CF2D4] hover:bg-[#7CF2D4]/5 transition-all"
                >
                  <LinkedinIcon className="w-4 h-4 text-[#7CF2D4]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={RESUME_DATA.personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-[#F4F6FF] hover:border-[#A98BFF]/50 hover:text-[#A98BFF] hover:bg-[#A98BFF]/5 transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-[#A98BFF]" />
                  <span>GitHub</span>
                </a>

                <a
                  href={RESUME_DATA.personal.social.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-[#F4F6FF] hover:border-white/40 hover:bg-white/10 transition-all"
                >
                  <Globe className="w-4 h-4 text-[#FF8A5B]" />
                  <span>Portfolio</span>
                </a>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Right Column: Working Contact Form (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="lg:col-span-7"
        >
          <TiltCard
            floatingAnimation="slight"
            className="p-6 sm:p-8 md:p-10 border border-white/10 hover:border-[#7CF2D4]/40 bg-[#14182C]/85"
          >
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#F4F6FF] mb-2">
              Send a Transmission
            </h3>
            <p className="text-xs sm:text-sm text-[#C9CEE0] font-sans mb-6">
              I respond promptly to discuss engineering roles, contract consulting, and tech architecture.
            </p>

            {statusMessage.type && (
              <div
                className={`p-4 rounded-xl mb-6 flex items-start gap-3 text-sm ${
                  statusMessage.type === "success"
                    ? "bg-[#7CF2D4]/15 border border-[#7CF2D4]/40 text-[#7CF2D4]"
                    : "bg-red-500/15 border border-red-500/40 text-red-200"
                }`}
              >
                {statusMessage.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono uppercase text-[#C9CEE0]/80 mb-2"
                  >
                    Your Name <span className="text-[#7CF2D4]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-[#F4F6FF] placeholder-[#C9CEE0]/40 text-sm focus:border-[#7CF2D4] focus:bg-[#07080F] focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono uppercase text-[#C9CEE0]/80 mb-2"
                  >
                    Your Email <span className="text-[#7CF2D4]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-[#F4F6FF] placeholder-[#C9CEE0]/40 text-sm focus:border-[#7CF2D4] focus:bg-[#07080F] focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-mono uppercase text-[#C9CEE0]/80 mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Software Engineer Opportunity / Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-[#F4F6FF] placeholder-[#C9CEE0]/40 text-sm focus:border-[#7CF2D4] focus:bg-[#07080F] focus:outline-none transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono uppercase text-[#C9CEE0]/80 mb-2"
                >
                  Message <span className="text-[#7CF2D4]">*</span>
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your product, requirements, or engineering timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-[#F4F6FF] placeholder-[#C9CEE0]/40 text-sm focus:border-[#7CF2D4] focus:bg-[#07080F] focus:outline-none transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold text-sm text-[#07080F] bg-gradient-to-r from-[#7CF2D4] to-[#A98BFF] shadow-[0_0_25px_rgba(124,242,212,0.35)] hover:shadow-[0_0_35px_rgba(169,139,255,0.5)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#07080F]" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#07080F]" />
                    <span>Dispatch Transmission</span>
                  </>
                )}
              </button>
            </form>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
