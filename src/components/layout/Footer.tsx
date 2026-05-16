"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { FaGithub, FaFacebook, FaInstagram } from "react-icons/fa";
import { personalInfo } from "@/data/personal";
import { fadeIn } from "@/lib/animations";

const socials = [
  { Icon: FaGithub,   href: personalInfo.socials.github   ?? "#", label: "GitHub"   },
  { Icon: FaFacebook, href: personalInfo.socials.facebook ?? "#", label: "Facebook" },
  { Icon: FaInstagram,href: "#",                                  label: "Instagram" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="relative py-10 px-6 border-t border-white/[0.04]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeIn}
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-5">
        {/* Social icons */}
        <div className="flex items-center gap-4">
          {socials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 rounded-full flex items-center justify-center border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.05] transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <Icon size={17} className="text-white/45" />
            </a>
          ))}
        </div>

        {/* Made with love */}
        <p className="flex items-center gap-1.5 text-sm text-white/40">
          Made with <Heart size={14} className="text-red-500 fill-red-500" /> by{" "}
          <a
            href={personalInfo.socials.github ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400/80 hover:text-cyan-400 transition-colors"
          >
            @sonpham811z
          </a>
        </p>

        {/* Copyright */}
        <p className="text-xs text-white/25">
          © {currentYear} All rights reserved
        </p>
      </div>
    </motion.footer>
  );
}
