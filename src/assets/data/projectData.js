import { imageAsset } from "../images/imagesAsset";
import { aiSkillsIcons } from "../images/aiSkillsIcons";

/**
 * Universal skill icon resolver.
 * Maps any technology string to authentic local brand SVGs/WebP/PNGs.
 */
export const getSkillIcon = (skillName) => {
  const normalized = (skillName || "").toLowerCase().replace(/[\s.-]/g, "");

  if (normalized.includes("react")) return imageAsset.reactImg;
  if (normalized.includes("next")) return aiSkillsIcons.nextjs;
  if (normalized.includes("typescript")) return aiSkillsIcons.typescript;
  if (normalized.includes("js3d") || normalized === "javascript" || normalized === "js") return imageAsset.jsImg;
  if (normalized.includes("html")) return imageAsset.htmlImg;
  if (normalized.includes("css")) return imageAsset.cssImg;
  if (normalized.includes("tailwind")) return imageAsset.tailwindImg;
  if (normalized.includes("gsap")) return imageAsset.gsapImg;
  if (normalized.includes("framer")) return imageAsset.framerImg;
  if (normalized.includes("three")) return aiSkillsIcons.threejs;

  if (normalized.includes("node")) return imageAsset.nodejsImg;
  if (normalized.includes("express")) return imageAsset.expressImg;
  if (normalized.includes("mongo")) return imageAsset.mongodbImg;
  if (normalized.includes("python")) return imageAsset.pythonImg;
  if (normalized.includes("java") && !normalized.includes("script")) return imageAsset.javaImg;
  if (normalized.includes("c++") || normalized.includes("cpp")) return imageAsset.cppImg;
  if (normalized === "c") return imageAsset.cImg;
  if (normalized.includes("supabase")) return imageAsset.supabaseImg;
  if (normalized.includes("appwrite")) return imageAsset.appwriteImg;
  if (normalized.includes("postgres") || normalized.includes("prisma") || normalized.includes("sql")) return imageAsset.supabaseImg;

  if (normalized.includes("vercel")) return imageAsset.vercelImg;
  if (normalized.includes("inngest")) return imageAsset.inngest;
  if (normalized.includes("clerk")) return aiSkillsIcons.clerk;
  if (normalized.includes("vscode")) return imageAsset.vscodeImg;
  if (normalized.includes("git") && !normalized.includes("hub")) return imageAsset.gitImg;
  if (normalized.includes("github")) return imageAsset.githubImg;
  if (normalized.includes("postman")) return imageAsset.postmanImg;
  if (normalized.includes("email")) return aiSkillsIcons.emailjs;

  if (normalized.includes("gemini")) return aiSkillsIcons.gemini;
  if (normalized.includes("rag")) return aiSkillsIcons.rag;
  if (normalized.includes("vector") || normalized.includes("embed") || normalized.includes("pinecone")) return aiSkillsIcons.vectorDb;
  if (normalized.includes("voice") || normalized.includes("speech") || normalized.includes("audio")) return aiSkillsIcons.llm;
  if (normalized.includes("socket")) return imageAsset.nodejsImg;
  if (normalized.includes("modal")) return imageAsset.pythonImg;
  if (normalized.includes("trpc")) return aiSkillsIcons.typescript;
  if (normalized.includes("llm") || normalized.includes("agent") || normalized.includes("ai")) return aiSkillsIcons.llm;

  return imageAsset.reactImg;
};

const projectData = [
  {
    id: "voice-ai",
    title: "VoiceAI",
    subtitle: "AI-Powered Voice Generation Platform",
    category: "AI & GenAI",
    filterGroup: "AI & GenAI",
    year: "2026",
    featured: true,
    accentColor: "#4F46E5",
    description:
      "Full-stack AI voice platform transforming text into natural speech and enabling personalized voice cloning through serverless GPU inference and async job pipelines.",
    highlights: [
      "Built with Next.js, TypeScript, and tRPC, serving 20+ users with ~30s average generation time.",
      "Deployed open-source TTS models on Modal serverless GPUs, cutting inference cost and latency by 50%.",
      "Engineered reliable background job orchestration and retries using Inngest and PostgreSQL (Prisma).",
    ],
    projectImage: imageAsset.voiceAi,
    skills: ["Next.js", "TypeScript", "tRPC", "Prisma", "PostgreSQL", "Modal", "Inngest"],
    liveDemo: "https://voice-ai-steel.vercel.app/",
    codeDemo: "https://github.com/Ratnesh-Chaturvedi/Voice-AI",
  },
  {
    id: "learning-room",
    title: "Learning Room",
    subtitle: "Real-Time Collaborative Study Platform",
    category: "Full-Stack",
    filterGroup: "Full-Stack",
    year: "2026",
    featured: true,
    accentColor: "#0284C7",
    description:
      "Collaborative learning space where students create study rooms and work together in real time with interactive whiteboards, live discussions, and shared notes.",
    highlights: [
      "Architected low-latency room synchronization and live messaging with Socket.IO and Node.js.",
      "Designed interactive shared whiteboards and real-time collaborative note workflows.",
      "Built persistent room, session, and user management backed by Express.js and MongoDB.",
    ],
    projectImage: imageAsset.learningRoom,
    skills: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    liveDemo: "https://learning-roomai.vercel.app/",
    codeDemo: "https://github.com/Ratnesh-Chaturvedi/Learning-Room-",
  },
  {
    id: "connectin",
    title: "ConnectIn",
    subtitle: "Full-Stack Social Networking Platform",
    category: "Full-Stack",
    filterGroup: "Full-Stack",
    year: "2025–2026",
    featured: false,
    accentColor: "#0EA5E9",
    description:
      "Modern social platform featuring interactive news feeds, real-time messaging, stories, background event workflows, and optimized media delivery.",
    highlights: [
      "Implemented interactive feeds, stories, and real-time chat supporting 50+ test users/posts.",
      "Secured 10+ API routes using Clerk authentication and JWT authorization.",
      "Integrated Inngest background workflows and ImageKit CDN, improving media load time by 80%.",
    ],
    projectImage: imageAsset.project5,
    skills: ["React", "Node.js", "Express.js", "MongoDB", "Clerk", "Inngest", "Socket.IO"],
    liveDemo: "https://connectin-ten.vercel.app/",
    codeDemo: "https://github.com/Ratnesh-Chaturvedi/ConnectIn-Social-Media-WebApp",
  },
  {
    id: "hospital",
    title: "CarePulse Hospital App",
    subtitle: "Healthcare Consultation & Booking",
    category: "Full-Stack",
    filterGroup: "Full-Stack",
    year: "2025",
    featured: false,
    accentColor: "#10B981",
    description:
      "Doctor-patient consultation and appointment booking platform with real-time schedule management, role-based dashboards, and structured medical records.",
    highlights: [
      "Built separate patient, doctor, and admin dashboards with role-based access control.",
      "Implemented conflict-free slot booking and appointment status management.",
      "Deployed full-stack MERN architecture with responsive UI for seamless mobile booking.",
    ],
    projectImage: imageAsset.project1,
    skills: ["React", "Node.js", "Express.js", "MongoDB", "Vercel"],
    liveDemo: "https://doctor-appointment-booking-six-kappa.vercel.app/",
    codeDemo: "https://github.com/Ratnesh-Chaturvedi/Hospital-frontend",
  },
  {
    id: "k72",
    title: "K72.ca Agency Experience",
    subtitle: "Creative Motion & Typographic Study",
    category: "Creative UI",
    filterGroup: "Creative UI",
    year: "2025",
    featured: false,
    accentColor: "#EA580C",
    description:
      "Editorial agency recreation exploring fluid physics cursor dynamics, precision GSAP ScrollTrigger choreography, and expressive typographic layouts.",
    highlights: [
      "Crafted custom scroll-driven transitions and staggered editorial typography with GSAP.",
      "Built responsive, fluid motion choreography without sacrificing 60fps performance.",
      "Styled with clean utility-first architecture in Tailwind CSS.",
    ],
    projectImage: imageAsset.project2,
    skills: ["React", "GSAP", "Tailwind CSS"],
    liveDemo: "https://k72-ca-frontend.vercel.app/",
    codeDemo: "https://github.com/Ratnesh-Chaturvedi/K72.ca-Frontend",
  },
  {
    id: "gemini",
    title: "Gemini AI Studio UI",
    subtitle: "Generative AI Conversational Interface",
    category: "AI & GenAI",
    filterGroup: "AI & GenAI",
    year: "2025",
    featured: false,
    accentColor: "#7C3AED",
    description:
      "Clean conversational AI client integrating Gemini API prompt streaming, structured response rendering, and responsive multi-session state.",
    highlights: [
      "Integrated Google Gemini API with real-time streaming conversational responses.",
      "Built clean prompt history, code formatting, and responsive workspace layout.",
      "Focused on low-friction keyboard-first chat UX.",
    ],
    projectImage: imageAsset.project3,
    skills: ["React", "Tailwind CSS", "Gemini API"],
    liveDemo: "https://github.com/Ratnesh-Chaturvedi/Gemini-Ui-Clone",
    codeDemo: "https://github.com/Ratnesh-Chaturvedi/Gemini-Ui-Clone",
  },
];

export default projectData;
