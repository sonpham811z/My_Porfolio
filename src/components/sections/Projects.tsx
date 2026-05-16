"use client";

import { useRef, useState, useMemo } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Search, Calendar, Sparkles, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { projects } from "@/data/projects";
import { staggerContainer, staggerChild, viewportOnce } from "@/lib/animations";
import type { Project } from "@/types";

// Collect all unique filter tabs from project categories
const ALL_LABEL = "All Projects";
const allCategories = [
  ALL_LABEL,
  ...Array.from(new Set(projects.flatMap((p) => p.categories))),
];

function countForCategory(cat: string) {
  if (cat === ALL_LABEL) return projects.length;
  return projects.filter((p) => p.categories.includes(cat)).length;
}

// ─── Project card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20, scale: 0.97 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group relative rounded-2xl overflow-hidden border border-white/[0.07] hover:border-white/[0.15] transition-colors duration-300 cursor-pointer"
      style={{ background: "rgba(12, 17, 35, 0.9)" }}
    >
      {/* ── Preview image area ── */}
      <div className="relative h-52 overflow-hidden">
        {/* Gradient background as preview */}
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{ background: project.gradient }}
        />

        {/* Decorative grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Tech stack preview in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-wrap justify-center gap-2 px-6">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[11px] font-semibold rounded-md text-white/80 border border-white/20"
                style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Date badge — bottom left */}
        <div className="absolute bottom-3 left-3">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/80"
            style={{ background: "rgba(8,12,28,0.75)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <Calendar size={11} className="text-blue-400" />
            {project.period}
          </span>
        </div>

        {/* Live badge — top right */}
        {project.liveUrl && (
          <div className="absolute top-3 right-3">
            <span
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold text-emerald-400"
              style={{ background: "rgba(8,12,28,0.75)", backdropFilter: "blur(10px)", border: "1px solid rgba(52,211,153,0.25)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          </div>
        )}
      </div>

      {/* ── Card body ── */}
      <div className="p-5">
        {/* Title */}
        <h3 className="text-base font-bold text-white/90 mb-2 group-hover:text-white transition-colors flex items-center gap-2">
          <span className="text-lg leading-none">{project.emoji}</span>
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-white/40 leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[11px] font-medium rounded-md text-white/50 border border-white/[0.08] bg-white/[0.03]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-2 py-0.5 text-[11px] font-medium rounded-md text-white/30 border border-white/[0.05]">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white/80 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <FaGithub size={13} />
              Source
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-blue-400/70 hover:text-blue-400 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={13} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────
export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, viewportOnce);
  const [activeFilter, setActiveFilter] = useState(ALL_LABEL);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list =
      activeFilter === ALL_LABEL
        ? projects
        : projects.filter((p) => p.categories.includes(activeFilter));

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [activeFilter, search]);

  return (
    <SectionWrapper id="projects" animated={false}>
      <div ref={ref}>
        {/* ── Section header pill ── */}
        <motion.div
          className="flex justify-center mb-10"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerChild}
        >
          <div
            className="inline-flex items-center gap-3 px-7 py-3 rounded-2xl border border-white/[0.08]"
            style={{ background: "rgba(15, 20, 45, 0.9)" }}
          >
            <Code2 size={20} className="text-blue-400" />
            <h2
              className="text-2xl md:text-3xl font-bold"
              style={{
                background: "linear-gradient(135deg, #a855f7 0%, #c084fc 40%, #ec4899 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              My Projects
            </h2>
            <Sparkles size={20} className="text-purple-400" />
          </div>
        </motion.div>

        {/* ── Search bar ── */}
        <motion.div
          className="relative max-w-2xl mx-auto mb-8"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerChild}
        >
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-5 py-3.5 pr-12 rounded-2xl text-sm text-white/70 placeholder-white/20 outline-none transition-all duration-300 border border-white/[0.08] focus:border-white/[0.18]"
            style={{ background: "rgba(15, 20, 45, 0.8)" }}
          />
          <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none" />
        </motion.div>

        {/* ── Filter tabs ── */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          {allCategories.map((cat) => {
            const active = activeFilter === cat;
            return (
              <motion.button
                key={cat}
                variants={staggerChild}
                onClick={() => setActiveFilter(cat)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border"
                style={
                  active
                    ? {
                        background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                        borderColor: "transparent",
                        color: "#ffffff",
                      }
                    : {
                        background: "rgba(15,20,45,0.6)",
                        borderColor: "rgba(255,255,255,0.08)",
                        color: "rgba(255,255,255,0.55)",
                      }
                }
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {cat}
                <span
                  className="text-xs px-1.5 py-0.5 rounded-md font-semibold"
                  style={
                    active
                      ? { background: "rgba(255,255,255,0.25)", color: "#fff" }
                      : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" }
                  }
                >
                  {countForCategory(cat)}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* ── Project grid ── */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full text-center py-16 text-white/25 text-sm"
              >
                No projects match &quot;{search}&quot;
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
