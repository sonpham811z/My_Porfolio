import type { SkillCategory } from "@/types";

// All gradients stay within the purple → blue → indigo palette
const G = {
  purple:  "linear-gradient(135deg, #7c3aed, #a855f7)",
  indigo:  "linear-gradient(135deg, #4f46e5, #6366f1)",
  blue:    "linear-gradient(135deg, #2563eb, #60a5fa)",
  violet:  "linear-gradient(135deg, #6d28d9, #8b5cf6)",
  sky:     "linear-gradient(135deg, #0284c7, #38bdf8)",
  fuchsia: "linear-gradient(135deg, #9333ea, #c026d3)",
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend Development",
    icon: "Server",
    progress: 90,
    gradient: G.blue,
    skills: [
      { name: "Node.js / Express.js", level: 3 },
      { name: "ASP.NET Core", level: 3 },
      { name: "C# (.NET 9/10)", level: 3 },
      { name: "gRPC", level: 2 },
      { name: "SignalR", level: 2 },
      { name: "RabbitMQ", level: 2 },
      { name: "REST API Design", level: 3 },
    ],
  },
  {
    name: "Cloud & DevOps",
    icon: "Cloud",
    progress: 82,
    gradient: G.indigo,
    skills: [
      { name: "Azure (AKS, ACR, Key Vault)", level: 3 },
      { name: "Kubernetes", level: 2 },
      { name: "Terraform (IaC)", level: 2 },
      { name: "GitHub Actions", level: 3 },
      { name: "Jenkins", level: 2 },
      { name: "Docker", level: 3 },
    ],
  },
  {
    name: "Architecture",
    icon: "Layers",
    progress: 87,
    gradient: G.purple,
    skills: [
      { name: "Microservices", level: 3 },
      { name: "Clean Architecture", level: 3 },
      { name: "Event-Driven (MQ)", level: 2 },
      { name: "Blue-Green Deployment", level: 2 },
    ],
  },
  {
    name: "Databases",
    icon: "Database",
    progress: 85,
    gradient: G.violet,
    skills: [
      { name: "PostgreSQL", level: 3 },
      { name: "Redis", level: 2 },
      { name: "MongoDB", level: 2 },
      { name: "Supabase", level: 2 },
      { name: "OLAP / MDX", level: 2 },
    ],
  },
  {
    name: "Languages",
    icon: "Code",
    progress: 88,
    gradient: G.sky,
    skills: [
      { name: "JavaScript / TypeScript", level: 3 },
      { name: "C#", level: 3 },
      { name: "Python", level: 2 },
      { name: "SQL", level: 2 },
      { name: "Dart (Flutter)", level: 2 },
    ],
  },
  {
    name: "AI & Research",
    icon: "Brain",
    progress: 72,
    gradient: G.fuchsia,
    skills: [
      { name: "NLP / Transformers", level: 2 },
      { name: "Fine-tuning (LoRA)", level: 2 },
      { name: "DeBERTa / AraBERT", level: 2 },
      { name: "Vector Search", level: 2 },
      { name: "PyTorch", level: 2 },
    ],
  },
];
