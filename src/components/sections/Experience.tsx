"use client";

// ============================================
// EXPERIENCE SECTION
// Growth-focused timeline for early career
// Categories: education, internship, project, etc.
// ============================================

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  FolderGit2,
  GitBranch,
  Laptop,
  FlaskConical,
} from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { experiences } from "@/data/experience";
import {
  staggerContainer,
  staggerChild,
  fadeInLeft,
  viewportOnce,
} from "@/lib/animations";
import type { ExperienceEntry } from "@/types";

// Map experience types to icons and labels
const typeConfig: Record<
  ExperienceEntry["type"],
  { icon: React.ElementType; label: string; color: string }
> = {
  education: { icon: GraduationCap, label: "Education", color: "text-blue-400" },
  internship: { icon: Briefcase, label: "Internship", color: "text-emerald-400" },
  freelance: { icon: Laptop, label: "Freelance", color: "text-amber-400" },
  project: { icon: FolderGit2, label: "Project", color: "text-violet-400" },
  opensource: { icon: GitBranch, label: "Open Source", color: "text-rose-400" },
  research: { icon: FlaskConical, label: "Research", color: "text-fuchsia-400" },
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, viewportOnce);

  return (
    <SectionWrapper id="experience" animated={false}>
      <div ref={ref}>
        {/* Section label */}
        <motion.p
          className="text-xs uppercase tracking-[0.3em] text-glow/60 mb-4"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerChild}
        >
          Journey
        </motion.p>

        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInLeft}
        >
          My path so far.
        </motion.h2>

        <motion.p
          className="text-base text-white/30 mb-16 max-w-xl"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerChild}
        >
          Every step has been a learning opportunity. Here&apos;s where I&apos;ve been
          and what I&apos;ve learned along the way.
        </motion.p>

        {/* Timeline */}
        <motion.div
          className="relative"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          {/* Vertical timeline line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-glow/20 via-white/[0.06] to-transparent md:left-[23px]" />

          <div className="space-y-2">
            {experiences.map((exp) => {
              const config = typeConfig[exp.type];
              const Icon = config.icon;

              return (
                <motion.div
                  key={exp.id}
                  variants={staggerChild}
                  className="group relative pl-12 md:pl-16 py-6"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 top-8 w-3 h-3 rounded-full border-2 border-white/10 bg-[#0a0a12] group-hover:border-glow/40 transition-colors duration-300 md:left-3.5 md:w-3.5 md:h-3.5" />

                  {/* Card */}
                  <div className="p-6 rounded-2xl border border-white/[0.04] hover:border-white/[0.08] bg-white/[0.01] hover:bg-white/[0.02] transition-all duration-300">
                    {/* Type badge + period */}
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${config.color}`}
                      >
                        <Icon size={12} />
                        {config.label}
                      </span>
                      <span className="text-xs text-white/20">{exp.period}</span>
                    </div>

                    {/* Role + Organization */}
                    <h3 className="text-lg font-semibold text-white/90 mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-white/40 mb-3">
                      {exp.organization}
                      {exp.location && ` · ${exp.location}`}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-white/35 leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Technologies */}
                    {exp.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 text-xs text-white/40 bg-white/[0.03] border border-white/[0.04] rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Highlights */}
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5">
                        {exp.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-white/30"
                          >
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-glow/30 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
