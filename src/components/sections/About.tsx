"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { FileText, Code2, Sparkles } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { personalInfo } from "@/data/personal";
import {
  staggerContainer,
  staggerChild,
  fadeInLeft,
  fadeInRight,
  viewportOnce,
} from "@/lib/animations";

const PURPLE_GRADIENT = "linear-gradient(135deg, #a855f7 0%, #c084fc 50%, #818cf8 100%)";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, viewportOnce);

  const scrollToProjects = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

  return (
    <SectionWrapper id="about" animated={false}>
      <div ref={ref}>

        {/* ── Centered header ── */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h2
            variants={staggerChild}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4"
            style={{
              background: PURPLE_GRADIENT,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            About Me
          </motion.h2>
          <motion.p
            variants={staggerChild}
            className="flex items-center justify-center gap-2 text-sm text-white/40"
          >
            <Sparkles size={14} className="text-purple-400" />
            Turning ideas into scalable systems &amp; published research
            <Sparkles size={14} className="text-purple-400" />
          </motion.p>
        </motion.div>

        {/* ── Two-column body ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
          >
            {/* Name block */}
            <motion.div variants={staggerChild} className="mb-6">
              <p
                className="text-xl md:text-2xl font-semibold mb-1"
                style={{
                  background: PURPLE_GRADIENT,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Hello, I&apos;m
              </p>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                {personalInfo.name}
              </h3>
            </motion.div>

            {/* Bio */}
            <motion.div variants={staggerChild} className="space-y-4 mb-6">
              <p className="text-sm md:text-base text-white/55 leading-relaxed text-justify hyphens-auto">
                I am a third-year Information Systems student at UIT-VNUHCM (GPA 8.6/10), actively 
                seeking a Software Engineer Internship. My core focus is on Backend Engineering 
                and Distributed Systems, driven by a passion to build scalable, production-grade 
                infrastructure that solves real-world problems.
              </p>
              <p className="text-sm md:text-base text-white/55 leading-relaxed text-justify hyphens-auto">
                I specialize in architecting microservices using ASP.NET Core and Node.js, strictly 
                applying Clean Architecture principles. My hands-on experience goes beyond writing APIs—I 
                deploy full cloud-native stacks on Azure using Terraform, manage Kubernetes (AKS) 
                deployments, and build zero-touch CI/CD pipelines to ensure software ships reliably 
                with high availability.
              </p>
              <p className="text-sm md:text-base text-white/55 leading-relaxed text-justify hyphens-auto">
                While I also bring strong analytical rigor from my background in international NLP 
                research (co-authoring at EACL 2026 and ranking Top 9 globally at CLEF), my ultimate 
                goal is building great software. I believe that curiosity, deep technical rigor, and 
                a strong bias for action are what separate good engineers from truly great ones.
              </p>
            </motion.div>

            {/* Buttons */}
            <motion.div variants={staggerChild} className="flex flex-wrap gap-4">
              <a
                href={personalInfo.resumeUrl ?? "https://res.cloudinary.com/sonpham811205/image/upload/v1778940219/CV_3_znm5sx.pdf"}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: PURPLE_GRADIENT }}
              >
                <FileText size={15} />
                Download CV
              </a>
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white/70 border border-white/[0.15] hover:border-purple-400/50 hover:text-white/90 transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <Code2 size={15} className="text-purple-400" />
                View Projects
              </button>
            </motion.div>
          </motion.div>

          {/* Right: circular avatar */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeInRight}
          >
            <div className="relative">
              {/* Outer glow */}
              <div
                className="absolute rounded-full pointer-events-none"
                style={{
                  inset: "-20px",
                  background:
                    "radial-gradient(ellipse, rgba(168,85,247,0.35) 0%, rgba(99,102,241,0.15) 50%, transparent 70%)",
                  filter: "blur(20px)",
                }}
                aria-hidden="true"
              />

              {/* Dark circle background */}
              <div
                className="relative rounded-full flex items-center justify-center overflow-hidden"
                style={{
                  width: 340,
                  height: 340,
                  background:
                    "radial-gradient(ellipse at 40% 35%, #1e2a5e 0%, #0d1024 60%, #080c1a 100%)",
                  border: "2px solid rgba(168,85,247,0.20)",
                  boxShadow: "inset 0 0 60px rgba(0,0,0,0.5)",
                }}
              >
                <Image
                  src="/avatar2.jpg"
                  alt="Son Pham"
                  width={350}
                  height={350}
                  priority
                  className="rounded-full object-cover w-full h-full"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </SectionWrapper>
  );
}
