import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "social-network",
    title: "Social Networking Platform",
    emoji: "🌐",
    period: "2026",
    description:
      "5-microservice social platform (Clean Architecture) with real-time messaging via SignalR + gRPC, Redis caching, and CI/CD pipeline cutting deploy time by 85%.",
    longDescription:
      "Led a 4-person team to architect 5 microservices using Clean Architecture. Integrated Redis distributed cache for SignalR WebSocket mappings. Re-engineered inter-service comms with gRPC + RabbitMQ. GitHub Actions CI/CD to production VPS.",
    technologies: ["ASP.NET Core", "Flutter", "PostgreSQL", "RabbitMQ", "gRPC", "SignalR", "Redis", "Docker", "GitHub Actions"],
    categories: ["Featured", "Backend", "DevOps"],
    gradient: "linear-gradient(135deg, #1e3a5f 0%, #3b82f6 50%, #0f1d30 100%)",
    imageUrl: "/project%20image/SocialNetowrkPlatform.png",
    githubUrl: "https://github.com/sonpham811z/Android-SocialNetwork-API",
    featured: true,
  },
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    emoji: "🛒",
    period: "2025",
    description:
      "Azure cloud deployment with full Terraform IaC (AKS, ACR, Key Vault). Blue-Green Kubernetes strategy ensuring 99.9% availability and zero-downtime rollbacks.",
    longDescription:
      "Provisioned full Azure infra (AKS, ACR, Key Vault) with Terraform. Blue-Green Deployment on Kubernetes for 99.9% uptime. Secrets secured via Azure Managed Identity.",
    technologies: ["Node.js", "React", "Kubernetes", "Terraform", "Azure AKS", "Azure Key Vault", "Jenkins", "Docker"],
    categories: ["Featured", "DevOps", "Backend"],
    gradient: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    imageUrl: "/project%20image/E_commerce.png",
    githubUrl: "https://github.com/sonpham811z/E_Commerce",
    liveUrl: "https://haadtech.shop",
    featured: true,
  },
  {
    id: "library-system",
    title: "Library Management System",
    emoji: "📚",
    period: "2026",
    description:
      "Full-stack library platform with 15+ REST API modules, AI chatbot (LangChain + Gemini) for natural language book search, and Azure Container Apps deployment.",
    longDescription:
      "15+ REST API modules with layered architecture. AI chatbot using LangChain + Groq/Gemini for natural language queries. Dual-token JWT auth. Path-specific GitHub Actions CI/CD.",
    technologies: ["Node.js", "React", "Supabase", "LangChain", "Azure", "Docker", "GitHub Actions", "Tailwind CSS"],
    categories: ["Featured", "Backend", "AI/Research"],
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)",
    imageUrl: "/project%20image/Library.png",
    githubUrl: "https://github.com/sonpham811z/Library-Management-System",
    featured: true,
  },
  {
    id: "it-jobs",
    title: "IT Jobs Recruitment Platform",
    emoji: "💼",
    period: "2024",
    description:
      "RESTful API for IT job recruitment with dual-auth (seeker & employer), real-time notifications via Socket.io, interview scheduling, and skill-testing modules.",
    longDescription:
      "Dual JWT authentication for job seekers and employers. Real-time notifications with Socket.io. Cloudinary file uploads for CVs. Nodemailer automated emails for interview scheduling.",
    technologies: ["Node.js", "ExpressJS", "MongoDB", "Socket.io", "JWT", "Cloudinary", "Nodemailer"],
    categories: ["Featured", "Backend"],
    gradient: "linear-gradient(135deg, #0d1117 0%, #161b22 50%, #21262d 100%)",
    imageUrl: "/project%20image/IT_Jobs.png",
    githubUrl: "https://github.com/sonpham811z/IT_Jobs_API",
    featured: true,
  },
  {
    id: "trello-clone",
    title: "Trello Clone",
    emoji: "📋",
    period: "2024",
    description:
    "Full-stack Kanban project management board modeled after Trello, with drag-and-drop cards, board management, and real-time collaboration features.",
    longDescription:
    "Kanban board with drag-and-drop task management. Board, list, and card CRUD operations. User authentication and workspace sharing. Built with PHP backend and JavaScript frontend.",
    technologies: ["PHP", "JavaScript", "ExpressJS", "MySQL", "HTML/CSS"],
    categories: ["Featured", "Backend"],
    gradient: "linear-gradient(135deg, #0a1628 0%, #1565c0 50%, #0d47a1 100%)",
    imageUrl: "/project%20image/Trello.png",
    githubUrl: "https://github.com/sonpham811z/Trello_Full_PHP",
    featured: true,
  },
  {
    id: "encrypt-lab",
    title: "Encrypt Lab",
    emoji: "🔐",
    period: "2024",
    description:
      "Interactive web-based cryptography playground implementing classic encryption algorithms (Caesar, Vigenère, RSA, AES, etc.) in pure JavaScript — zero frameworks, zero dependencies.",
    longDescription:
      "Built entirely with vanilla JavaScript and native browser APIs. Implements multiple classical and modern encryption algorithms from scratch. Clean UI with real-time encode/decode feedback.",
    technologies: ["JavaScript", "HTML", "CSS", "Algorithms", "Cryptography"],
    categories: ["Featured", "Security"],
    gradient: "linear-gradient(135deg, #0a1a0f 0%, #14532d 50%, #052e16 100%)",
    imageUrl: "/project%20image/encrypt.png",
    githubUrl: "https://github.com/sonpham811z/Encrypt-Lab",
    liveUrl: "https://sonpham811z.github.io/Encrypt-Lab/",
    featured: true,
  },
];
