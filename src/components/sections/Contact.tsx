"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, User, AtSign, FileText, MessageSquare, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { personalInfo } from "@/data/personal";
import { staggerContainer, staggerChild, viewportOnce } from "@/lib/animations";

const PURPLE = "linear-gradient(135deg, #a855f7 0%, #c084fc 50%, #818cf8 100%)";

const contactItems = [
  { icon: Mail,   label: "Email",    value: personalInfo.email },
  { icon: Phone,  label: "Phone",    value: personalInfo.phone ?? "" },
  { icon: MapPin, label: "Location", value: "Ho Chi Minh, Viet Nam" },
];

const socials = [
  { Icon: FaGithub,    href: personalInfo.socials.github   ?? "#", label: "GitHub"    },
  { Icon: FaFacebook,  href: personalInfo.socials.facebook ?? "#", label: "Facebook"  },
  { Icon: FaLinkedin,  href: "#",                                  label: "LinkedIn"  },
  { Icon: FaInstagram, href: "#",                                  label: "Instagram" },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, viewportOnce);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.open(
      `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    );
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <SectionWrapper id="contact" animated={false}>
      <div ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h2
            variants={staggerChild}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3"
            style={{ background: PURPLE, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
          >
            Get In Touch
          </motion.h2>
          <motion.p
            variants={staggerChild}
            className="flex items-center justify-center gap-2 text-sm text-white/35"
          >
            <Sparkles size={13} className="text-purple-400" />
            I&apos;m always open to new opportunities and collaborations. Feel free to reach out!
            <Sparkles size={13} className="text-purple-400" />
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6">
          {/* ── Left column ── */}
          <div className="flex flex-col gap-6">
            {/* Contact info card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl p-8 border border-white/[0.07]"
              style={{ background: "#111827" }}
            >
              <div className="space-y-6">
                {contactItems.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: "rgba(168,85,247,0.10)",
                        border: "1px solid rgba(168,85,247,0.20)",
                      }}
                    >
                      <Icon size={18} className="text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs text-white/35 mb-0.5">{label}</p>
                      <p className="text-sm font-medium text-white/85">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Connect With Me */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl p-8 border border-white/[0.07]"
              style={{ background: "#111827" }}
            >
              <p className="text-sm font-semibold text-white/80 mb-5">Connect With Me</p>
              <div className="flex gap-3">
                {socials.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href !== "#" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-12 h-12 rounded-full flex items-center justify-center border border-white/[0.10] hover:border-purple-500/40 hover:bg-purple-500/[0.06] transition-all duration-200"
                    style={{ background: "rgba(255,255,255,0.04)" }}
                  >
                    <Icon size={18} className="text-white/50" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Right: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-2xl p-8 border border-white/[0.07]"
            style={{ background: "#111827", minWidth: "300px" }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                  Your Name <User size={13} className="text-purple-400" />
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Please write your name"
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 outline-none border border-white/[0.07] focus:border-purple-500/40 transition-colors"
                  style={{ background: "#0d1117" }}
                />
              </div>

              {/* Email */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                  Your Email <AtSign size={13} className="text-purple-400" />
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="x@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 outline-none border border-white/[0.07] focus:border-purple-500/40 transition-colors"
                  style={{ background: "#0d1117" }}
                />
              </div>

              {/* Subject */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                  Subject <FileText size={13} className="text-purple-400" />
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="How can I help you?"
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 outline-none border border-white/[0.07] focus:border-purple-500/40 transition-colors"
                  style={{ background: "#0d1117" }}
                />
              </div>

              {/* Message */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                  Your Message <MessageSquare size={13} className="text-purple-400" />
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  rows={8}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 outline-none border border-white/[0.07] focus:border-purple-500/40 transition-colors resize-none"
                  style={{ background: "#0d1117" }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: PURPLE }}
              >
                <Send size={15} />
                {sent ? "Message Sent!" : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
