"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Clock, Calendar } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { staggerContainer, staggerChild, fadeInLeft, viewportOnce, hoverLift } from "@/lib/animations";
import type { BlogPost } from "@/types";

// Placeholder blog posts — replace with Medium RSS fetch when you have a Medium account
const placeholderPosts: BlogPost[] = [
  {
    title: "Getting Started with Docker for Backend Developers",
    excerpt: "A practical guide to containerizing your Node.js and .NET applications for development and production environments.",
    url: "#",
    publishedAt: "2025-12-15",
    readingTime: "5 min read",
    categories: ["Docker", "DevOps", "Backend"],
  },
  {
    title: "Clean Architecture Patterns in Node.js",
    excerpt: "How I structure my backend projects for maintainability, testability, and scalability — lessons learned from real projects.",
    url: "#",
    publishedAt: "2025-11-20",
    readingTime: "7 min read",
    categories: ["Node.js", "Architecture", "Best Practices"],
  },
  {
    title: "Setting Up CI/CD with Jenkins and GitHub Actions",
    excerpt: "A comparison of two popular CI/CD tools and how to set up automated pipelines for your projects.",
    url: "#",
    publishedAt: "2025-10-08",
    readingTime: "6 min read",
    categories: ["CI/CD", "Jenkins", "GitHub Actions"],
  },
];

export default function Blog() {
  const ref = useRef(null);
  const isInView = useInView(ref, viewportOnce);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <SectionWrapper id="blog" animated={false}>
      <div ref={ref}>
        <motion.p className="text-xs uppercase tracking-[0.3em] text-[#3b82f6]/60 mb-4" initial="hidden" animate={isInView ? "visible" : "hidden"} variants={staggerChild}>Blog</motion.p>
        <motion.h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight" initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeInLeft}>Thoughts & writing.</motion.h2>
        <motion.p className="text-base text-white/30 mb-16 max-w-xl" initial="hidden" animate={isInView ? "visible" : "hidden"} variants={staggerChild}>I write about things I learn — technical deep-dives, tutorials, and reflections on software engineering.</motion.p>

        <motion.div className="space-y-4" initial="hidden" animate={isInView ? "visible" : "hidden"} variants={staggerContainer}>
          {placeholderPosts.map((post, index) => (
            <motion.a key={index} href={post.url} target={post.url !== "#" ? "_blank" : undefined} rel="noopener noreferrer" variants={staggerChild} whileHover={hoverLift} className="group block p-6 md:p-8 rounded-2xl border border-white/[0.04] hover:border-white/[0.08] bg-white/[0.01] hover:bg-white/[0.02] transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3 text-xs text-white/25">
                    <span className="flex items-center gap-1"><Calendar size={12} />{formatDate(post.publishedAt)}</span>
                    {post.readingTime && <span className="flex items-center gap-1"><Clock size={12} />{post.readingTime}</span>}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold text-white/80 group-hover:text-white mb-2 transition-colors">{post.title}</h3>
                  <p className="text-sm text-white/30 leading-relaxed mb-4">{post.excerpt}</p>
                  {post.categories && (
                    <div className="flex flex-wrap gap-1.5">
                      {post.categories.map((cat) => (
                        <span key={cat} className="px-2 py-0.5 text-xs text-white/25 bg-white/[0.02] border border-white/[0.04] rounded-md">{cat}</span>
                      ))}
                    </div>
                  )}
                </div>
                <ArrowUpRight size={18} className="text-white/10 group-hover:text-white/40 shrink-0 mt-1 transition-colors" />
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
