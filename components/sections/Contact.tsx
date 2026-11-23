"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { z } from "zod";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  CheckCircle2,
  Copy,
  Check,
  Globe,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import { ScrollReveal, HeadingReveal } from "@/components/ui/ScrollReveal";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRocketLaunching, setIsRocketLaunching] = useState(false);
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
    setFormErrors({});
    setStatusMessage({ type: null, text: "" });

    // Zod validation
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0] as string] = issue.message;
        }
      });
      setFormErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    setIsRocketLaunching(true);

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

      setStatusMessage({
        type: "success",
        text: "Your message has been sent successfully! I will reply within 24 hours.",
      });

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#7CF2D4", "#5EEAD4", "#FFFFFF"],
      });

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
      setTimeout(() => setIsRocketLaunching(false), 1200);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="mb-16 text-left">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101528] border border-[#7CF2D4]/30 text-xs font-semibold text-[#7CF2D4] mb-3 font-mono">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>START A CONVERSATION</span>
          </div>
        </ScrollReveal>

        <HeadingReveal as="h2" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4F6FF]">
          Let&apos;s build something that defies gravity.
        </HeadingReveal>

        <ScrollReveal delay={0.15}>
          <p className="max-reading-width text-base sm:text-lg text-[#D5DAEA] mt-3 font-sans leading-[1.75]">
            Have an engineering role to fill, a complex product to architect, or an AI project to ship? Drop a transmission below.
          </p>
        </ScrollReveal>
      </div>

      {/* 2-COLUMN LAYOUT: LEFT = READING ZONE + FORM, RIGHT = DIRECT COORDINATES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT COLUMN: CONTACT FORM & COORDINATES (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <ScrollReveal className="reading-panel">
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#F4F6FF] mb-2">
              Dispatch a Transmission
            </h3>
            <p className="text-sm text-[#D5DAEA] font-sans mb-6">
              I respond promptly to discuss engineering opportunities, consulting, and system design.
            </p>

            {statusMessage.type && (
              <div
                className={`p-4 rounded-xl mb-6 flex items-start gap-3 text-sm ${
                  statusMessage.type === "success"
                    ? "bg-[#7CF2D4]/15 border border-[#7CF2D4]/40 text-[#7CF2D4]"
                    : "bg-red-500/15 border border-[#FF6B6B] text-red-200"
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

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono uppercase text-[#D5DAEA]/80 mb-2"
                  >
                    Your Name <span className="text-[#7CF2D4]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (formErrors.name) setFormErrors({ ...formErrors, name: "" });
                    }}
                    placeholder="e.g. Alex Morgan"
                    className={`w-full px-4 py-3.5 min-h-[52px] rounded-xl bg-[#0A0F1C] border text-[#F4F6FF] placeholder-[#D5DAEA]/40 text-base focus:border-[#7CF2D4] focus:outline-none transition-all ${
                      formErrors.name ? "border-[#FF6B6B]" : "border-[#5A6690]"
                    }`}
                  />
                  {formErrors.name && (
                    <p className="text-xs text-[#FF6B6B] mt-1 font-mono">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono uppercase text-[#D5DAEA]/80 mb-2"
                  >
                    Your Email <span className="text-[#7CF2D4]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (formErrors.email) setFormErrors({ ...formErrors, email: "" });
                    }}
                    placeholder="alex@company.com"
                    className={`w-full px-4 py-3.5 min-h-[52px] rounded-xl bg-[#0A0F1C] border text-[#F4F6FF] placeholder-[#D5DAEA]/40 text-base focus:border-[#7CF2D4] focus:outline-none transition-all ${
                      formErrors.email ? "border-[#FF6B6B]" : "border-[#5A6690]"
                    }`}
                  />
                  {formErrors.email && (
                    <p className="text-xs text-[#FF6B6B] mt-1 font-mono">{formErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-mono uppercase text-[#D5DAEA]/80 mb-2"
                >
                  Subject <span className="text-[#7CF2D4]">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => {
                    setFormData({ ...formData, subject: e.target.value });
                    if (formErrors.subject) setFormErrors({ ...formErrors, subject: "" });
                  }}
                  placeholder="Software Engineer Role / Project Inquiry"
                  className={`w-full px-4 py-3.5 min-h-[52px] rounded-xl bg-[#0A0F1C] border text-[#F4F6FF] placeholder-[#D5DAEA]/40 text-base focus:border-[#7CF2D4] focus:outline-none transition-all ${
                    formErrors.subject ? "border-[#FF6B6B]" : "border-[#5A6690]"
                  }`}
                />
                {formErrors.subject && (
                  <p className="text-xs text-[#FF6B6B] mt-1 font-mono">{formErrors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono uppercase text-[#D5DAEA]/80 mb-2"
                >
                  Message <span className="text-[#7CF2D4]">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (formErrors.message) setFormErrors({ ...formErrors, message: "" });
                  }}
                  placeholder="Tell me about your product, requirements, or timeline..."
                  className={`w-full px-4 py-3.5 rounded-xl bg-[#0A0F1C] border text-[#F4F6FF] placeholder-[#D5DAEA]/40 text-base focus:border-[#7CF2D4] focus:outline-none transition-all resize-y ${
                    formErrors.message ? "border-[#FF6B6B]" : "border-[#5A6690]"
                  }`}
                />
                {formErrors.message && (
                  <p className="text-xs text-[#FF6B6B] mt-1 font-mono">{formErrors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 min-h-[52px] rounded-xl font-bold text-sm text-[#07080F] bg-[#7CF2D4] border-2 border-[#7CF2D4] shadow-[0_0_20px_rgba(124,242,212,0.25)] hover:bg-[#8FF6DC] hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60 cursor-pointer overflow-hidden relative"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#07080F]" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <div className={`transition-transform duration-500 ${isRocketLaunching ? "-translate-y-10" : ""}`}>
                      <Send className="w-4 h-4 text-[#07080F]" />
                    </div>
                    <span>Send message</span>
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>

        {/* RIGHT COLUMN: DIRECT COORDINATES (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <ScrollReveal delay={0.2} className="reading-panel space-y-5">
            <div>
              <h3 className="text-xl font-bold font-heading text-[#F4F6FF] mb-1">
                Direct Coordinates
              </h3>
              <p className="text-xs sm:text-sm text-[#D5DAEA] font-sans">
                Available across phone, email, and professional networks.
              </p>
            </div>

            {/* Email Card with One-Click Copy */}
            <div className="p-3.5 rounded-xl bg-[#0A0F1C] border border-[#5A6690]/60 flex items-center justify-between gap-3 overflow-visible">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-lg bg-[#7CF2D4]/10 border border-[#7CF2D4]/30 flex items-center justify-center text-[#7CF2D4] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-mono text-[#D5DAEA]/70 uppercase">
                    Email
                  </div>
                  <a
                    href={`mailto:${RESUME_DATA.personal.email}`}
                    className="text-xs sm:text-sm font-semibold text-[#F4F6FF] hover:text-[#7CF2D4] transition-colors break-words block"
                  >
                    {RESUME_DATA.personal.email}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#D5DAEA] hover:text-[#7CF2D4] transition-colors shrink-0 cursor-pointer"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-[#7CF2D4]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone */}
            <div className="p-3.5 rounded-xl bg-[#0A0F1C] border border-[#5A6690]/60 flex items-center gap-3 overflow-visible">
              <div className="w-9 h-9 rounded-lg bg-[#A98BFF]/10 border border-[#A98BFF]/30 flex items-center justify-center text-[#A98BFF] shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-mono text-[#D5DAEA]/70 uppercase">
                  Mobile / WhatsApp
                </div>
                <a
                  href={`tel:${RESUME_DATA.personal.phone.replace(/\s+/g, "")}`}
                  className="text-xs sm:text-sm font-semibold text-[#F4F6FF] hover:text-[#A98BFF] transition-colors break-words block"
                >
                  {RESUME_DATA.personal.phone}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="p-3.5 rounded-xl bg-[#0A0F1C] border border-[#5A6690]/60 flex items-center gap-3 overflow-visible">
              <div className="w-9 h-9 rounded-lg bg-[#7CF2D4]/10 border border-[#7CF2D4]/30 flex items-center justify-center text-[#7CF2D4] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-mono text-[#D5DAEA]/70 uppercase">
                  Location
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#F4F6FF] break-words">
                  {RESUME_DATA.personal.address}
                </div>
              </div>
            </div>

            {/* Social Network Profiles */}
            <div className="pt-3 border-t border-white/10">
              <div className="text-xs font-mono text-[#D5DAEA]/70 uppercase mb-3">
                Professional Networks
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <a
                  href={RESUME_DATA.personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[#0A0F1C] border border-[#5A6690]/60 text-xs font-semibold text-[#F4F6FF] hover:border-[#7CF2D4] hover:text-[#7CF2D4] transition-all cursor-pointer"
                >
                  <LinkedinIcon className="w-4 h-4 text-[#7CF2D4]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={RESUME_DATA.personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[#0A0F1C] border border-[#5A6690]/60 text-xs font-semibold text-[#F4F6FF] hover:border-[#A98BFF] hover:text-[#A98BFF] transition-all cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4 text-[#A98BFF]" />
                  <span>GitHub</span>
                </a>

                <a
                  href={RESUME_DATA.personal.social.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[#0A0F1C] border border-[#5A6690]/60 text-xs font-semibold text-[#F4F6FF] hover:border-[#7CF2D4] hover:text-[#7CF2D4] transition-all cursor-pointer"
                >
                  <Globe className="w-4 h-4 text-[#7CF2D4]" />
                  <span>Portfolio</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
