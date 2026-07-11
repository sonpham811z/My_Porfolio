"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Code2, GraduationCap, Layers, ExternalLink, Sparkles,
  GraduationCap as EducationIcon, FlaskConical, Calendar, Trophy,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  SiNodedotjs, SiDotnet, SiDocker, SiKubernetes, SiTerraform,
  SiGithubactions, SiJenkins,
  SiPostgresql, SiRedis, SiMongodb, SiSupabase,
  SiJavascript, SiTypescript, SiPython, SiDart,
  SiReact, SiNextdotjs, SiTailwindcss, SiGit, SiPostman,
  SiRabbitmq, SiFlutter, SiExpress, SiSharp,
} from "react-icons/si";
import { Cloud as AzureIcon } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { projects } from "@/data/projects";
import { staggerContainer, staggerChild, viewportOnce } from "@/lib/animations";

// ─── Types ──────────────────────────────────────────────────────────────────
type TabId = "projects" | "qualifications" | "techstack";

// ─── Tab config ─────────────────────────────────────────────────────────────
const TABS: { id: TabId; label: string; Icon: React.ElementType }[] = [
  { id: "projects", label: "Projects", Icon: Code2 },
  { id: "qualifications", label: "Qualifications", Icon: GraduationCap },
  { id: "techstack", label: "Tech Stack", Icon: Layers },
];

const PURPLE = "linear-gradient(135deg, #a855f7 0%, #c084fc 50%, #818cf8 100%)";

// ─── Tech Stack data — uniform dark card bg, brand icon color ────────────────
const CARD = "#111827"; // same card bg for all
const techItems = [
  { name: "Node.js",        Icon: SiNodedotjs,     color: "#4ade80" },
  { name: "ASP.NET Core",   Icon: SiDotnet,        color: "#818cf8" },
  { name: "C#",             Icon: SiSharp,         color: "#a78bfa" },
  { name: "Express.js",     Icon: SiExpress,       color: "#d1d5db" },
  { name: "RabbitMQ",       Icon: SiRabbitmq,      color: "#fb923c" },
  { name: "Flutter",        Icon: SiFlutter,       color: "#60a5fa" },
  { name: "Docker",         Icon: SiDocker,        color: "#60a5fa" },
  { name: "Kubernetes",     Icon: SiKubernetes,    color: "#818cf8" },
  { name: "Terraform",      Icon: SiTerraform,     color: "#a78bfa" },
  { name: "Azure",          Icon: AzureIcon,       color: "#60a5fa" },
  { name: "GitHub Actions", Icon: SiGithubactions, color: "#93c5fd" },
  { name: "Jenkins",        Icon: SiJenkins,       color: "#f87171" },
  { name: "PostgreSQL",     Icon: SiPostgresql,    color: "#818cf8" },
  { name: "Redis",          Icon: SiRedis,         color: "#f87171" },
  { name: "MongoDB",        Icon: SiMongodb,       color: "#4ade80" },
  { name: "Supabase",       Icon: SiSupabase,      color: "#34d399" },
  { name: "JavaScript",     Icon: SiJavascript,    color: "#fbbf24" },
  { name: "TypeScript",     Icon: SiTypescript,    color: "#60a5fa" },
  { name: "Python",         Icon: SiPython,        color: "#93c5fd" },
  { name: "Dart",           Icon: SiDart,          color: "#60a5fa" },
  { name: "React",          Icon: SiReact,         color: "#67e8f9" },
  { name: "Next.js",        Icon: SiNextdotjs,     color: "#e2e8f0" },
  { name: "Tailwind CSS",   Icon: SiTailwindcss,   color: "#67e8f9" },
  { name: "Git",            Icon: SiGit,           color: "#fb923c" },
  { name: "Postman",        Icon: SiPostman,       color: "#fb923c" },
];

// ─── Education data ───────────────────────────────────────────────────────────
const education = [
  {
    school: "University of Information Technology (UIT), VNU-HCM",
    shortName: "UIT — VNU-HCM",
    degree: "B.Sc. Information Systems",
    period: "Sep 2023 — Dec 2026",
    detail: "GPA: 8.6/10 · Academic Excellence Scholarship · Top 5% of IS dept.",
    logo: "/logo/UIT.png",
  },
  {
    school: "Luong The Vinh High School for the Gifted",
    shortName: "Luong The Vinh",
    degree: "High School Diploma (Gifted Program)",
    period: "2019 — 2022",
    detail: "Mathematics-specialized program · Strong foundation in logic and problem solving",
    logo: "/logo/LTV.webp",
  },
];

// ─── Activities data ──────────────────────────────────────────────────────────
const activities = [
  {
    name: "PrompterSquad",
    role: "Member",
    period: "2024 — Present",
    type: "Community",
    result: null,
    typeColor: "#a855f7",
    dot: "#a855f7",
  },
  {
    name: "SwinHackathon 2026",
    role: null,
    period: "2026",
    type: "Hackathon",
    result: "Top 20",
    typeColor: "#3b82f6",
    dot: "#3b82f6",
  },
  {
    name: "Attacker 2025",
    role: null,
    period: "2025",
    type: "Competition",
    result: "Top 50",
    typeColor: "#ef4444",
    dot: "#ef4444",
  },
  {
    name: "DataThon 2026",
    role: null,
    period: "2026",
    type: "Competition",
    result: "Top 20",
    typeColor: "#f59e0b",
    dot: "#f59e0b",
  },
];

// ─── Research data ────────────────────────────────────────────────────────────
const research = [
  {
    role: "First Author",
    title: "Fact-Checking Numerical Claims with DeBERTa + LoRA",
    venue: "CLEF 2026 — International Competition",
    period: "2026",
    highlight: "Ranked Top 9 / 30 international teams",
    tags: ["DeBERTa", "LoRA", "Learning-to-Rank", "NLP"],
    color: "#a855f7",
  },
  {
    role: "Co-author",
    title: "Arabic Medical Text Classification with AraBERT",
    venue: "EACL 2026 — 19th Conference of the European Chapter of ACL",
    period: "2026",
    highlight: "Published at EACL · Ranked 13th on international leaderboard",
    tags: ["AraBERT", "NLP", "Medical NLP", "Transformers"],
    color: "#ec4899",
  },
];

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group rounded-2xl overflow-hidden border border-white/[0.07] hover:border-white/[0.16] transition-colors duration-300"
      style={{ background: "#111827" }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        {!imgError && project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
            unoptimized
          />
        ) : (
          <div
            className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
            style={{ background: project.gradient }}
          >
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
          </div>
        )}
        {/* Date badge */}
        <div className="absolute bottom-3 left-3 z-10">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium text-white/80"
            style={{ background: "rgba(4,8,20,0.80)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <Calendar size={10} className="text-blue-400" />
            {project.period}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="text-sm font-bold text-white/90 mb-2 group-hover:text-white transition-colors flex items-center gap-1.5">
          <span>{project.emoji}</span>
          {project.title}
        </h3>
        <p className="text-xs text-white/40 leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.technologies.slice(0, 4).map((t) => (
            <span key={t} className="px-1.5 py-0.5 text-[10px] rounded text-white/40 border border-white/[0.07] bg-white/[0.02]">
              {t}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-1.5 py-0.5 text-[10px] rounded text-white/25 border border-white/[0.05]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Footer links */}
        <div className="flex items-center gap-3 pt-3 border-t border-white/[0.06]">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-blue-400/70 hover:text-blue-400 transition-colors"
            >
              <ExternalLink size={11} />
              Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] text-white/20 cursor-not-allowed select-none">
              <ExternalLink size={11} />
              Live Demo
            </span>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-white/70 hover:text-white border border-white/[0.10] hover:border-white/[0.22] transition-all"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <FaGithub size={12} />
              Repo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Qualifications Tab ───────────────────────────────────────────────────────
function QualificationsTab() {
  return (
    <motion.div
      key="qualifications"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-6"
    >
      {/* Top row: Education + Research */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Education */}
        <div
          className="rounded-2xl p-6 border border-white/[0.07]"
          style={{ background: "#111827" }}
        >
          <div className="flex items-center gap-2 mb-6">
            <EducationIcon size={18} className="text-purple-400" />
            <h3 className="text-base font-bold text-white/90">Education</h3>
          </div>
          <div className="space-y-6">
            {education.map((edu, i) => (
              <div key={i} className="flex gap-4">
                <span className="mt-1 w-2 h-2 rounded-full bg-purple-400 shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className="rounded-md overflow-hidden shrink-0 flex items-center justify-center"
                      style={{ width: 28, height: 28, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      <Image src={edu.logo} alt={edu.shortName} width={24} height={24} className="object-contain" unoptimized />
                    </div>
                    <p className="text-sm font-semibold text-white/85 leading-tight">{edu.school}</p>
                  </div>
                  <p className="text-xs text-purple-300/70 mb-0.5">{edu.degree}</p>
                  <p className="text-[11px] text-white/35 mb-1">{edu.period}</p>
                  <p className="text-[11px] text-white/40 leading-relaxed">{edu.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Research */}
        <div
          className="rounded-2xl p-6 border border-white/[0.07]"
          style={{ background: "#111827" }}
        >
          <div className="flex items-center gap-2 mb-6">
            <FlaskConical size={18} className="text-fuchsia-400" />
            <h3 className="text-base font-bold text-white/90">Research</h3>
          </div>
          <div className="space-y-6">
            {research.map((r, i) => (
              <div key={i} className="flex gap-4">
                <span className="mt-1 w-2 h-2 rounded-full shrink-0" style={{ background: r.color }} />
                <div>
                  <span
                    className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mb-2"
                    style={{ background: `${r.color}22`, color: r.color, border: `1px solid ${r.color}44` }}
                  >
                    {r.role}
                  </span>
                  <p className="text-sm font-semibold text-white/85 mb-1 leading-snug">{r.title}</p>
                  <p className="text-[11px] text-white/35 mb-1">{r.venue} · {r.period}</p>
                  <p className="text-[11px] font-medium mb-2" style={{ color: r.color }}>{r.highlight}</p>
                  <div className="flex flex-wrap gap-1">
                    {r.tags.map((tag) => (
                      <span key={tag} className="px-1.5 py-0.5 text-[10px] rounded text-white/40 border border-white/[0.07] bg-white/[0.02]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: Activities — full width */}
      <div
        className="rounded-2xl p-6 border border-white/[0.07]"
        style={{ background: "#111827" }}
      >
        <div className="flex items-center gap-2 mb-6">
          <Trophy size={18} className="text-amber-400" />
          <h3 className="text-base font-bold text-white/90">Activities &amp; Competitions</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activities.map((act, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 p-4 rounded-xl border border-white/[0.06]"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              {/* Type badge */}
              <span
                className="self-start text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: `${act.typeColor}20`,
                  color: act.typeColor,
                  border: `1px solid ${act.typeColor}40`,
                }}
              >
                {act.type}
              </span>

              {/* Name */}
              <p className="text-sm font-semibold text-white/85 leading-snug">{act.name}</p>

              {/* Role or result */}
              <div className="flex items-center justify-between mt-auto">
                <span className="text-[11px] text-white/35">{act.period}</span>
                {act.result ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full text-emerald-400"
                    style={{ background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.25)" }}
                  >
                    🏆 {act.result}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{ background: `${act.typeColor}18`, color: act.typeColor, border: `1px solid ${act.typeColor}35` }}
                  >
                    {act.role}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Tech Stack Tab ───────────────────────────────────────────────────────────
function TechStackTab() {
  return (
    <motion.div
      key="techstack"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3"
    >
      {techItems.map((item, i) => (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, delay: i * 0.025 }}
          whileHover={{ y: -4, transition: { duration: 0.15 } }}
          className="flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl border border-white/[0.07] hover:border-purple-500/30 transition-all duration-200 cursor-default"
          style={{ background: CARD }}
        >
          <item.Icon size={30} color={item.color} />
          <span className="text-[10px] font-medium text-white/50 text-center leading-tight">{item.name}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function PortfolioShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, viewportOnce);
  const [activeTab, setActiveTab] = useState<TabId>("projects");

  return (
    <SectionWrapper id="showcase" animated={false}>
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
            Portfolio Showcase
          </motion.h2>
          <motion.p variants={staggerChild} className="flex items-center justify-center gap-2 text-sm text-white/35">
            <Sparkles size={13} className="text-purple-400" />
            Explore my journey through projects, qualifications, and technical expertise
            <Sparkles size={13} className="text-purple-400" />
          </motion.p>
        </motion.div>

        {/* Tab bar */}
        <motion.div
          className="flex w-full rounded-2xl overflow-hidden border border-white/[0.07] mb-10"
          style={{ background: "#0d1424" }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerChild}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex-1 flex flex-col items-center gap-1.5 py-4 px-3 transition-all duration-300 relative"
                style={active ? { background: "linear-gradient(135deg, #312060 0%, #1e1545 100%)" } : {}}
              >
                <tab.Icon
                  size={18}
                  style={{ color: active ? "#c084fc" : "rgba(255,255,255,0.3)" }}
                />
                <span
                  className="text-xs font-semibold"
                  style={{ color: active ? "#fff" : "rgba(255,255,255,0.4)" }}
                >
                  {tab.label}
                </span>
                {/* Active bottom border */}
                {active && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full"
                    style={{ background: PURPLE }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <div className="min-h-[480px]">
        <AnimatePresence mode="wait">
          {activeTab === "projects" && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {projects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </motion.div>
          )}
          {activeTab === "qualifications" && <QualificationsTab />}
          {activeTab === "techstack" && <TechStackTab />}
        </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
