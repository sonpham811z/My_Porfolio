"use client";

// ============================================
// WORK EXPERIENCE SECTION
// Timeline of internships / professional work
// Data source: src/data/experience.ts
// (entries with type internship | freelance | opensource)
// ============================================

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  Briefcase, Calendar, MapPin, ExternalLink, Sparkles, ChevronRight,
} from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { experiences } from "@/data/experience";
import { staggerContainer, staggerChild, viewportOnce } from "@/lib/animations";
import type { ExperienceEntry } from "@/types";

const PURPLE = "linear-gradient(135deg, #a855f7 0%, #c084fc 50%, #818cf8 100%)";

const typeLabels: Record<ExperienceEntry["type"], string> = {
  education: "Education",
  internship: "Internship",
  freelance: "Freelance",
  project: "Project",
  opensource: "Open Source",
  research: "Research",
};

const workExperiences = experiences.filter((e) =>
  ["internship", "freelance", "opensource"].includes(e.type)
);

function ExperienceCard({ entry }: { entry: ExperienceEntry }) {
  return (
    <motion.article
      variants={staggerChild}
      className="relative rounded-2xl p-6 md:p-8 border border-white/[0.07] hover:border-purple-500/25 transition-colors duration-300"
      style={{ background: "#111827" }}
    >
      <div className="flex flex-col md:flex-row md:items-start gap-5">
        {/* Company logo (falls back to briefcase icon box) */}
        {entry.logo ? (
          <div
            className="flex items-center justify-center rounded-xl shrink-0 px-2.5 py-1.5"
            style={{
              width: 110,
              height: 56,
              background: "#ffffff",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <Image
              src={entry.logo}
              alt={`${entry.organization} logo`}
              width={96}
              height={40}
              className="object-contain w-full h-full"
              unoptimized
            />
          </div>
        ) : (
          <div
            className="flex items-center justify-center rounded-xl shrink-0"
            style={{ width: 52, height: 52, background: PURPLE }}
          >
            <Briefcase size={24} color="white" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          {/* Type badge + period */}
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span
              className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full text-emerald-400"
              style={{ background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.25)" }}
            >
              {typeLabels[entry.type]}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-white/40">
              <Calendar size={11} className="text-blue-400" />
              {entry.period}
            </span>
            {entry.location && (
              <span className="inline-flex items-center gap-1.5 text-[11px] text-white/40">
                <MapPin size={11} className="text-purple-400" />
                {entry.location}
              </span>
            )}
          </div>

          {/* Role + organization */}
          <h3 className="text-lg md:text-xl font-bold text-white/90 mb-1">
            {entry.role}
          </h3>
          {entry.organizationUrl ? (
            <a
              href={entry.organizationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-300/80 hover:text-purple-300 transition-colors mb-3"
            >
              {entry.organization}
              <ExternalLink size={12} />
            </a>
          ) : (
            <p className="text-sm font-semibold text-purple-300/80 mb-3">
              {entry.organization}
            </p>
          )}

          {/* Description */}
          <p className="text-sm text-white/55 leading-relaxed mb-4">
            {entry.description}
          </p>

          {/* Highlights */}
          {entry.highlights && entry.highlights.length > 0 && (
            <ul className="space-y-2 mb-4">
              {entry.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-[13px] text-white/45 leading-relaxed">
                  <ChevronRight size={14} className="text-purple-400 shrink-0 mt-0.5" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          {/* Tech tags */}
          {entry.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {entry.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 text-[10px] rounded text-white/40 border border-white/[0.07] bg-white/[0.02]"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function WorkExperience() {
  const ref = useRef(null);
  const isInView = useInView(ref, viewportOnce);

  if (workExperiences.length === 0) return null;

  return (
    <SectionWrapper id="experience" animated={false}>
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
            Work Experience
          </motion.h2>
          <motion.p
            variants={staggerChild}
            className="flex items-center justify-center gap-2 text-sm text-white/35"
          >
            <Sparkles size={13} className="text-purple-400" />
            Where I&apos;ve applied my engineering skills in the real world
            <Sparkles size={13} className="text-purple-400" />
          </motion.p>
        </motion.div>

        {/* Entries */}
        <motion.div
          className="flex flex-col gap-6 max-w-3xl mx-auto"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          {workExperiences.map((entry) => (
            <ExperienceCard key={entry.id} entry={entry} />
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
