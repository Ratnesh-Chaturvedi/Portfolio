import { imageAsset } from "../images/imagesAsset";
import { aiSkillsIcons } from "../images/aiSkillsIcons";

export const HERO_STATS = [
  { label: "Internship", value: "Cling Infotech", detail: "Full Stack Dev Intern" },
  { label: "DSA & Problem Solving", value: "500+ Solved", detail: "LeetCode 1717 Max Rating" },
  { label: "Hackathons", value: "3rd / 100+ Teams", detail: "National-Level Podium" },
  { label: "Education", value: "8.37 CGPA", detail: "B.Tech CSE · 2023–2027" },
];

export const EXPERIENCE_DATA = [
  {
    role: "Full Stack Developer Intern",
    company: "Cling Infotech",
    location: "Noida, India",
    period: "August 2026 – October 2026",
    summary:
      "Engineered internal AI retrieval tooling, reusable frontend architecture, and production REST API integrations across client applications.",
    bullets: [
      "Built a RAG-based internal chatbot using LLM APIs, embeddings, and Pinecone vector search, enabling employees to query 10+ documents and reducing information retrieval time by 90%.",
      "Developed 8+ responsive, reusable React.js components across 5 client projects, improving UI consistency and cutting development time by 40%.",
      "Integrated and tested REST APIs using Postman; resolved 15+ bugs, improving application stability and page load time by 60%.",
    ],
    stack: ["React.js", "REST APIs", "LLM APIs", "Pinecone", "Embeddings", "Postman"],
  },
];

export const EDUCATION_DATA = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Raj Kumar Goel Institute of Technology & Management",
    location: "Ghaziabad, Uttar Pradesh",
    period: "2023 – 2027",
    score: "CGPA: 8.37 / 10 (through 6th semester)",
  },
  {
    degree: "Class XII (CBSE)",
    institution: "Senior Secondary Education",
    location: "India",
    period: "2023",
    score: "83.2%",
  },
];

export const ACHIEVEMENTS_DATA = [
  {
    title: "3rd Place — National-Level Hackathon",
    detail: "Secured third place among 100+ competing engineering teams.",
    icon: "ri-trophy-line",
  },
  {
    title: "Finalist — Multiple National Hackathons",
    detail: "Led engineering teams to finals, owning product architecture and live demos.",
    icon: "ri-medal-line",
  },
  {
    title: "3rd Rank — Collegiate DSA Contest",
    detail: "Placed third in competitive algorithmic programming contest.",
    icon: "ri-code-box-line",
  },
];

export const ENGINEERING_PILLARS = [
  {
    num: "01",
    title: "AI Systems & RAG",
    description:
      "Designing practical retrieval-augmented pipelines with chunking, vector embeddings, Pinecone search, and serverless GPU inference on Modal.",
    icon: "ri-sparkling-2-line",
  },
  {
    num: "02",
    title: "Full-Stack Architecture",
    description:
      "Building end-to-end applications with Next.js, TypeScript, tRPC, Node.js, PostgreSQL, MongoDB, and reliable async queues via Inngest.",
    icon: "ri-stack-line",
  },
  {
    num: "03",
    title: "Clean Motion & Craft",
    description:
      "Pairing clear typographic hierarchy with purposeful spring physics and responsive interfaces that feel fast and natural on every screen.",
    icon: "ri-compasses-2-line",
  },
];

export const SKILL_GROUPS = [
  {
    title: "AI & Generative Systems",
    subtitle: "Retrieval, inference & intelligent workflows",
    accent: "#4F46E5",
    items: [
      { name: "RAG Pipelines", icon: aiSkillsIcons.rag },
      { name: "LLMs & Agents", icon: aiSkillsIcons.llm },
      { name: "Vector Embeddings", icon: aiSkillsIcons.embeddings },
      { name: "Pinecone & Vector DBs", icon: aiSkillsIcons.vectorDb },
      { name: "Prompt Engineering", icon: aiSkillsIcons.prompt },
      { name: "Gemini API", icon: aiSkillsIcons.gemini },
    ],
  },
  {
    title: "Frontend & Motion",
    subtitle: "Component systems, types & smooth UI",
    accent: "#0284C7",
    items: [
      { name: "React.js", icon: imageAsset.reactImg },
      { name: "Next.js", icon: aiSkillsIcons.nextjs },
      { name: "TypeScript", icon: aiSkillsIcons.typescript },
      { name: "JavaScript", icon: imageAsset.jsImg },
      { name: "Tailwind CSS", icon: imageAsset.tailwindImg },
      { name: "Framer Motion", icon: imageAsset.framerImg },
      { name: "GSAP", icon: imageAsset.gsapImg },
    ],
  },
  {
    title: "Backend, Data & Cloud",
    subtitle: "APIs, persistence & serverless workflows",
    accent: "#059669",
    items: [
      { name: "Node.js", icon: imageAsset.nodejsImg },
      { name: "Express.js", icon: imageAsset.expressImg },
      { name: "MongoDB", icon: imageAsset.mongodbImg },
      { name: "PostgreSQL / Supabase", icon: imageAsset.supabaseImg },
      { name: "Inngest", icon: imageAsset.inngest },
      { name: "Clerk Auth", icon: aiSkillsIcons.clerk },
      { name: "Vercel", icon: imageAsset.vercelImg },
    ],
  },
  {
    title: "Languages & Tooling",
    subtitle: "Core CS foundations & developer workflow",
    accent: "#EA580C",
    items: [
      { name: "C++", icon: imageAsset.cppImg },
      { name: "Python", icon: imageAsset.pythonImg },
      { name: "C", icon: imageAsset.cImg },
      { name: "Git", icon: imageAsset.gitImg },
      { name: "GitHub", icon: imageAsset.githubImg },
      { name: "Postman", icon: imageAsset.postmanImg },
      { name: "VS Code", icon: imageAsset.vscodeImg },
    ],
  },
];

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Ratnesh-Chaturvedi",
    icon: "ri-github-fill",
    handle: "@Ratnesh-Chaturvedi",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ratnesh-chaturvedi-80ab94289/",
    icon: "ri-linkedin-box-fill",
    handle: "Ratnesh Chaturvedi",
  },
  {
    label: "Twitter / X",
    href: "https://x.com/ratnesh__16",
    icon: "ri-twitter-x-fill",
    handle: "@ratnesh__16",
  },
];
