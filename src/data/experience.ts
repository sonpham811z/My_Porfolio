// ============================================
// EXPERIENCE & EDUCATION
// Edit this file to add your journey entries
// Types: education | internship | freelance | project | opensource | research
// ============================================

import type { ExperienceEntry } from "@/types";

export const experiences: ExperienceEntry[] = [
  {
    id: "aipower",
    type: "internship",
    role: "Software Engineer Intern",
    organization: "AIPower",
    organizationUrl: "https://aipower.vn/",
    logo: "/logo/AIPower.jpg",
    location: "Ho Chi Minh City, Vietnam",
    period: "Mar 2026 — Jul 2026",
    description:
      "Backend developer on HannahOlala — an e-commerce platform for the cosmetics brand of the same name — working under the direct mentorship of a team leader.",
    technologies: [],
    highlights: [
      "Developed the Inventory (warehouse) management module on the vendor site",
      "Built the Marketing module supporting campaign features for the brand",
      "Implemented the Orders Management module for vendor-side order processing",
      "Collaborated closely with and was mentored by the team leader throughout the project",
    ],
  },
  {
    id: "uit",
    type: "education",
    role: "B.Sc. Information Systems",
    organization: "University of Information Technology — VNU-HCM",
    location: "Ho Chi Minh City, Vietnam",
    period: "Sep 2023 — Dec 2026 (Expected)",
    description:
      "Studying Information Systems with a focus on backend engineering, distributed systems, and cloud infrastructure. GPA: 8.6/10. Academic Excellence Scholarship (2024) — ranked Top 5% of the Information Systems department.",
    technologies: ["Distributed Databases", "OLAP & Data Warehousing", "Network Security", "Web Application Development", "Database Management Systems"],
    highlights: [
      "Academic Excellence Scholarship (2024) — Top 5% of IS department",
      "Relevant coursework scores 9.0+/10: Distributed Databases (9.5), OLAP & Data Warehousing (9.5), Network Security (9.3)",
      "Member of Prompter Squad AI research group",
      "Participated in Swin Hackathon 2026 & Datathon 2026",
    ],
  },
  {
    id: "clef-2026",
    type: "research",
    role: "First Author — Fact-Checking Numerical Claims",
    organization: "CLEF 2026 — International Competition",
    period: "2026",
    description:
      "Led research on fact-checking numerical claims using DeBERTa + LoRA, proposing a learning-to-rank system with hybrid loss and hard negative mining. Ranked Top 9 out of 30 international teams.",
    technologies: ["DeBERTa", "LoRA", "Python", "NLP", "Transformers", "PyTorch"],
    highlights: [
      "Ranked Top 9 / 30 international teams",
      "Proposed learning-to-rank system with hybrid loss and hard negative mining",
    ],
  },
  {
    id: "eacl-2026",
    type: "research",
    role: "Co-author — Arabic Medical Text Classification",
    organization: "EACL 2026 — European Chapter of ACL",
    period: "2026",
    description:
      "Co-authored research on Arabic Medical Text Classification using AraBERT, published at the 19th Conference of the European Chapter of the ACL. Ranked 13th on the official international leaderboard.",
    technologies: ["AraBERT", "NLP", "Python", "Transformers", "PyTorch"],
    highlights: [
      "Published at EACL 2026 (19th Conference of the European Chapter of ACL)",
      "Ranked 13th on the official international leaderboard",
    ],
  },
];
