"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Server, Cloud, Database, Code, Layers, Brain,
} from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { skillCategories } from "@/data/skills";
import { staggerContainer, staggerChild, fadeInLeft, viewportOnce } from "@/lib/animations";
import type { SkillCategory } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  Server, Cloud, Database, Code, Layers, Brain,
};

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const Icon = iconMap[category.icon] ?? Code;

  return (
    <motion.div
      ref={ref}
      variants={staggerChild}
      className="relative rounded-2xl p-6 border border-white/[0.07] hover:border-purple-500/20 transition-all duration-300 group overflow-hidden"
      style={{ background: "#111827" }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
    >
      {/* Subtle purple glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: "radial-gradient(ellipse 80% 60% at 20% 20%, rgba(168,85,247,0.05) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Header row: icon box + name */}
      <div className="flex items-center gap-4 mb-4">
        {/* Colored gradient icon box */}
        <div
          className="flex items-center justify-center rounded-xl shrink-0"
          style={{
            width: 48,
            height: 48,
            background: category.gradient,
          }}
        >
          <Icon size={22} color="white" />
        </div>
        <h3 className="text-base font-bold text-white/90 leading-tight">
          {category.name}
        </h3>
      </div>

      {/* Progress bar */}
      <div className="mb-5">
        <div className="h-[5px] rounded-full bg-white/[0.07] overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: category.gradient }}
            initial={{ width: 0 }}
            animate={isInView ? { width: `${category.progress}%` } : { width: 0 }}
            transition={{ duration: 1.1, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
          />
        </div>
      </div>

      {/* Skill tags */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            className="px-3 py-1 text-xs font-medium rounded-full border border-white/[0.12] text-white/55 bg-white/[0.03] hover:border-white/[0.25] hover:text-white/80 transition-all duration-200"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, viewportOnce);

  return (
    <SectionWrapper id="skills" animated={false}>
      <div ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.p
            variants={staggerChild}
            className="text-xs uppercase tracking-[0.3em] text-[#3b82f6]/60 mb-4"
          >
            Expertise
          </motion.p>
          <motion.h2
            variants={fadeInLeft}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
          >
            Skills &amp; Expertise
          </motion.h2>
          <motion.p
            variants={staggerChild}
            className="mt-4 text-base text-white/30 max-w-xl mx-auto"
          >
            Technologies I work with day-to-day, organized by domain.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          {skillCategories.map((category, i) => (
            <SkillCard key={category.name} category={category} index={i} />
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
