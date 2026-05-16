"use client";

// ============================================
// SECTION WRAPPER
// Reusable container for all page sections
// Provides consistent spacing, max-width,
// and scroll-triggered reveal animation
// ============================================

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeInUp, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: React.ReactNode;
  /** HTML id for navigation anchoring */
  id: string;
  /** Optional additional classes */
  className?: string;
  /** Whether to add the reveal animation (default: true) */
  animated?: boolean;
}

export default function SectionWrapper({
  children,
  id,
  className,
  animated = true,
}: SectionWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, viewportOnce);

  const content = (
    <section
      id={id}
      ref={ref}
      className={cn(
        "relative py-16 md:py-24 lg:py-32",
        "px-6 md:px-12 lg:px-20",
        "max-w-6xl mx-auto",
        className
      )}
    >
      {children}
    </section>
  );

  if (!animated) return content;

  return (
    <motion.div
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
    >
      {content}
    </motion.div>
  );
}
