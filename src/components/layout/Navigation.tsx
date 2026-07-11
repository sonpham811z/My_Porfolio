"use client";

// ============================================
// FLOATING NAVIGATION
// Circular toggle with staggered menu items
// Tracks active section via Intersection Observer
// ============================================

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, Briefcase, FolderGit2, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { navItems } from "@/data/navigation";
import { navMenuVariants, navItemVariants } from "@/lib/animations";
import { cn } from "@/lib/utils";

// Map icon name strings to lucide components
const iconMap: Record<string, React.ElementType> = {
  User,
  Briefcase,
  FolderGit2,
  Mail,
};

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Track which section is currently in view
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Track scroll position for nav background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = useCallback((href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  }, []);

  return (
    <>
      {/* Desktop top navigation — visible when scrolled */}
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 hidden md:block",
          "transition-all duration-500"
        )}
        initial={{ y: -100 }}
        animate={{ y: isScrolled ? 0 : -100 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="mx-auto max-w-6xl px-8">
          <nav
            className={cn(
              "flex items-center justify-between",
              "py-4 mt-4 px-6 rounded-2xl",
              "bg-[#0a0a12]/80 backdrop-blur-xl",
              "border border-white/[0.06]"
            )}
          >
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors"
            >
              <FaGithub size={18} />
              sonpham811z
            </button>

            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = iconMap[item.icon];
                const isActive = activeSection === item.href.replace("#", "");

                return (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-lg",
                      "text-xs font-medium transition-all duration-300",
                      isActive
                        ? "bg-glow/10 text-glow"
                        : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
                    )}
                  >
                    {Icon && <Icon size={14} />}
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile floating button + menu */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              className={cn(
                "absolute bottom-16 right-0",
                "flex flex-col gap-1 p-3 rounded-2xl",
                "bg-[#0a0a12]/95 backdrop-blur-xl",
                "border border-white/[0.06]",
                "min-w-[180px]"
              )}
              variants={navMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              {navItems.map((item) => {
                const Icon = iconMap[item.icon];
                const isActive = activeSection === item.href.replace("#", "");

                return (
                  <motion.button
                    key={item.href}
                    variants={navItemVariants}
                    onClick={() => scrollToSection(item.href)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-xl",
                      "text-sm font-medium transition-colors",
                      isActive
                        ? "bg-glow/10 text-glow"
                        : "text-white/60 hover:text-white hover:bg-white/[0.04]"
                    )}
                  >
                    {Icon && <Icon size={16} />}
                    {item.label}
                  </motion.button>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Toggle button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-12 h-12 rounded-full",
            "flex items-center justify-center",
            "bg-[#0a0a12]/90 backdrop-blur-xl",
            "border border-white/[0.08]",
            "text-white/80 hover:text-white",
            "transition-all duration-300",
            isOpen && "glow-blue"
          )}
          whileTap={{ scale: 0.95 }}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </motion.button>
      </div>
    </>
  );
}
