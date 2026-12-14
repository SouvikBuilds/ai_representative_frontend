// Display content mirrors backend/src/knowledge.md & allaboutme.md (the AI's source of truth).

export const profile = {
  name: "Souvik Chatterjee",
  first: "Souvik",
  role: "Full-stack MERN Developer",
  tagline: "B.Tech IT student who ships complete, deployed full-stack apps.",
  location: "Asansol, West Bengal, India",
  college: "Techno Main Salt Lake, Kolkata",
  email: "csouvik2006@gmail.com",
  github: "https://github.com/SouvikBuilds",
  linkedin: "https://www.linkedin.com/in/souvikbuilds04",
  live: "https://medslot.souvik.space/",
};

export const stats = [
  { value: "4", label: "Full-stack projects" },
  { value: "1", label: "Live in production" },
  { value: "93.75%", label: "Class 10 score" },
  { value: "2029", label: "B.Tech IT graduation" },
];

export const suggestions = [
  "Why should we hire Souvik?",
  "What's his strongest project?",
  "What are his honest weaknesses?",
  "Which tech stack does he use?",
  "How did he build auth in MedSlot?",
  "Is he open to internships?",
  "How can I contact him?",
];

export const projects = [
  {
    name: "MedSlot",
    year: "2026",
    kind: "Doctor appointment platform",
    blurb:
      "Users explore doctors, manage profiles and book appointments. Secure auth end-to-end, deployed on Render with a custom subdomain.",
    highlights: ["JWT access + refresh tokens", "HTTP-only cookies & bcrypt", "Magic Link login", "CORS & env config in prod"],
    stack: ["React", "Node", "Express", "MongoDB", "Tailwind", "JWT", "Cloudinary"],
    live: "https://medslot.souvik.space/",
    featured: true,
    ask: "Tell me about MedSlot and how Souvik built its authentication.",
  },
  {
    name: "PyRun",
    year: "Dec 2025",
    kind: "Online Python compiler",
    blurb:
      "Backend-driven code execution with stdin support, real-time output and structured syntax/runtime error handling. Deliberately no WebAssembly.",
    highlights: ["stdin support", "Real-time output", "Structured error handling"],
    stack: ["React", "Node", "Express"],
    live: "https://pyrun-compiler.vercel.app/",
    ask: "How does PyRun execute Python code?",
  },
  {
    name: "Imagify",
    year: "Oct 2025",
    kind: "AI text-to-image generator",
    blurb:
      "Prompt-to-image via the ClipDrop API, with auth, backend usage limits and Razorpay (test mode) for premium features.",
    highlights: ["ClipDrop AI API", "Usage limits", "Razorpay (test mode)"],
    stack: ["React", "Node", "Express", "MongoDB", "ClipDrop"],
    live: "https://imagify.souvik.space/",
    ask: "What did Souvik integrate in Imagify?",
  },
  {
    name: "VideoTube",
    year: "Sep 2025",
    kind: "Video platform backend",
    blurb:
      "REST APIs for videos, blogs, comments, subscriptions and playlists with pagination, watch history, likes and subscriber counts.",
    highlights: ["Middleware-protected routes", "Pagination", "Subscriptions & playlists"],
    stack: ["Node", "Express", "MongoDB", "Cloudinary"],
    repo: "https://github.com/SouvikBuilds/VideoTube-Backend",
    ask: "What backend skills does VideoTube show?",
  },
];

export const skills = [
  { group: "Languages", icon: "Code2", items: ["JavaScript", "Python", "C++"] },
  { group: "Frameworks", icon: "Zap", items: ["React.js", "Node.js", "Express.js", "Tailwind CSS"] },
  { group: "Web & Data", icon: "Database", items: ["HTML", "CSS", "MongoDB"] },
  { group: "Tools", icon: "Wrench", items: ["Git", "GitHub", "Postman", "Linux"] },
];

export const marquee = [
  "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT", "bcrypt", "Cloudinary",
  "ClipDrop", "Razorpay", "REST APIs", "Git", "Postman", "Linux", "Python", "C++",
];

export const strengths = [
  { title: "Builds end to end", proof: "MedSlot is live, with CORS, credentials and env config handled in production." },
  { title: "Security-minded", proof: "JWT refresh tokens, HTTP-only cookies, bcrypt, protected routes, magic links." },
  { title: "Strong backend basics", proof: "VideoTube: REST APIs, pagination, subscriptions, watch history." },
  { title: "Fast learner", proof: "4 projects in about a year, each one adding new tech." },
];

export const growth = [
  { title: "No professional experience yet", note: "All experience is project-based; Git & Postman workflows carry over." },
  { title: "No large-scale production", note: "Designs for scale, hasn't run high-traffic systems." },
  { title: "MERN-focused stack", note: "No TypeScript, SQL or Docker listed — yet." },
  { title: "Testing & CI/CD", note: "Not shown so far; an area to grow into." },
];

export const journey = [
  { period: "2025 — 2029", title: "B.Tech, Information Technology", place: "Techno Main Salt Lake, Kolkata", note: "Ongoing", icon: "GraduationCap" },
  { period: "2023 — 2025", title: "Higher Secondary (WBCHSE)", place: "Dhadka NCL Vidyamandir", note: "90.4%", icon: "GraduationCap" },
  { period: "2013 — 2023", title: "Madhyamik (WBBSE)", place: "Asansol Ramakrishna Mission High School", note: "93.75%", icon: "GraduationCap" },
];

export const achievements = [
  "Finalist — Inter-College Portfolio Making Competition",
  "Active Pravidihi Volunteer — SAMARTH Club (Tech Wing), Techno Main Salt Lake",
];
