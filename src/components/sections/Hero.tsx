"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import StarField from "@/components/canvas/StarField";
import { personalInfo } from "@/data/personal";
import {
  heroStagger,
  blurReveal,
  staggerChild,
  scrollIndicator,
} from "@/lib/animations";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = personalInfo.roles;

  const typeWriter = useCallback(() => {
    const currentRole = roles[currentRoleIndex];
    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        return 80 + Math.random() * 40;
      } else {
        setIsDeleting(true);
        return 2000;
      }
    } else {
      if (displayText.length > 0) {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        return 40;
      } else {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        return 500;
      }
    }
  }, [displayText, isDeleting, currentRoleIndex, roles]);

  useEffect(() => {
    const timeout = setTimeout(
      () => { const d = typeWriter(); void d; },
      isDeleting
        ? displayText.length > 0 ? 40 : 500
        : displayText.length < roles[currentRoleIndex].length
          ? 80 + Math.random() * 40
          : 2000
    );
    return () => clearTimeout(timeout);
  }, [typeWriter, displayText, isDeleting, currentRoleIndex, roles]);

  const scrollToAbout = () =>
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Star field background */}
      <StarField particleCount={180} />

      {/* Subtle navy radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(15,25,60,0.55) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{ background: "linear-gradient(to top, #000000, transparent)" }}
        aria-hidden="true"
      />

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center"
        variants={heroStagger}
        initial="hidden"
        animate="visible"
      >
        {/* ── Avatar ── */}
        <motion.div variants={staggerChild} className="mb-8 relative">
          {/* Outer purple glow */}
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              inset: "-12px",
              background: "radial-gradient(ellipse, rgba(168,85,247,0.5) 0%, rgba(139,92,246,0.25) 45%, transparent 70%)",
              filter: "blur(14px)",
            }}
            aria-hidden="true"
          />
          {/* Gradient border ring */}
          <div
            className="relative rounded-full p-[3px]"
            style={{
              background: "linear-gradient(135deg, #a855f7 0%, #c084fc 40%, #ec4899 100%)",
            }}
          >
            <div
              className="rounded-full overflow-hidden bg-[#050a14]"
              style={{ width: 168, height: 168 }}
            >
              <Image
                src="/avatar.jpg"
                alt="Son Pham"
                width={168}
                height={168}
                priority
                className="rounded-full object-cover w-full h-full"
              />
            </div>
          </div>
        </motion.div>

        {/* ── Heading ── */}
        <motion.h1
          variants={blurReveal}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-4"
        >
          <span className="text-white">Hello, I&apos;m </span>
          <span
            style={{
              background: "linear-gradient(135deg, #a855f7 0%, #c084fc 40%, #ec4899 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {personalInfo.name}
          </span>
          <span className="text-white/30">.</span>
        </motion.h1>

        {/* ── Typewriter ── */}
        <motion.p
          variants={staggerChild}
          className="text-xl md:text-2xl text-white/45 font-light mb-10"
        >
          I am a{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #2dd4bf, #38bdf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontWeight: 600,
            }}
          >
            {displayText}
          </span>
          <span className="animate-pulse" style={{ color: "#2dd4bf" }}>|</span>
        </motion.p>

        {/* ── CTA Buttons ── */}
        <motion.div
          variants={staggerChild}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <button
            onClick={scrollToAbout}
            className="group flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.10] hover:border-white/[0.2] text-white/80 hover:text-white text-sm font-medium transition-all duration-300"
          >
            Get to know me
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={scrollToContact}
            className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] hover:border-white/[0.15] text-white/70 hover:text-white text-sm font-medium transition-all duration-300"
          >
            <Mail size={16} />
            Contact me
          </button>
        </motion.div>

        {/* ── Social links ── */}
        <motion.div
          variants={staggerChild}
          className="flex items-center justify-center gap-5 mb-10"
        >
          {personalInfo.socials.github && (
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/25 hover:text-white/60 transition-colors duration-300"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
          )}
          {personalInfo.socials.website && (
            <a
              href={personalInfo.socials.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/25 hover:text-white/60 transition-colors duration-300"
              aria-label="Personal Website"
            >
              <Globe size={20} />
            </a>
          )}
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-white/25 hover:text-white/60 transition-colors duration-300"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </motion.div>

        {/* ── Status badge at bottom ── */}
        <motion.div variants={staggerChild}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white/45 border border-white/[0.07] bg-white/[0.02]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open to Software Engineer Intern opportunities
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/20 hover:text-white/40 transition-colors cursor-pointer"
        variants={scrollIndicator}
        initial="initial"
        animate="animate"
        onClick={scrollToAbout}
        aria-label="Scroll to content"
      >
        <ChevronDown size={24} />
      </motion.button>
    </section>
  );
}
