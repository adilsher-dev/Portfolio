// Edit all site content here. Empty links are hidden automatically.
export const site = {
  name: "Adil Sher",
  headline: "Computer Engineering Student | Software Developer | AI & GenAI Enthusiast",
  intro: "I'm a Computer Engineering student passionate about building practical software solutions and intelligent applications. I work with full-stack development, Python, Java, Generative AI, RAG systems, and Agentic AI. I enjoy learning new technologies and turning ideas into useful projects.",
  email: "adilsher90694@gmail.com",
  github: "https://github.com/adilsher-dev",
  linkedin: "https://www.linkedin.com/in/adil-sher-b06248353",
  leetcode: "https://leetcode.com/u/EtPJTrNvKa/",
  resume: "/resume.pdf",
};
export const about = [
  "I'm currently pursuing B.Tech in Computer Engineering at Aligarh Muslim University. I enjoy developing applications, solving programming problems, and exploring emerging technologies.",
  "I have experience with full-stack development and have been working on projects involving Generative AI, Large Language Models, Retrieval-Augmented Generation (RAG), and Agentic AI.",
  "My goal is to become a skilled software and AI engineer by continuously learning, building real-world projects, and contributing to meaningful technology solutions.",
];
export const highlights = ["B.Tech Computer Engineering", "Aligarh Muslim University", "CGPA: 8.9", "Software Development Intern – Walmart Global Tech India"];
export const skills: Record<string, string> = {
  "AI / Generative AI": "Generative AI, LLM Integration, Prompt Engineering, LangChain, LangGraph, RAG, Groq API, Agentic AI",
  "Programming Languages": "Java, Python, JavaScript, TypeScript, SQL",
  "Frontend": "React.js, Next.js, HTML, CSS, Tailwind CSS",
  "Backend": "Spring Boot, FastAPI, REST APIs",
  "Databases": "PostgreSQL, MySQL, MongoDB, Neon",
  "Tools and Core Concepts": "Git, GitHub, Maven, Postman, Data Structures and Algorithms, OOP, DBMS, Operating Systems, Computer Networks",
};
export const projects = [
  { title: "AI Research Agent", text: "An AI-powered research assistant that helps users research topics, upload and analyze documents, retrieve relevant information, and generate structured answers using RAG and agentic workflows.",
    tech: "Python, FastAPI, Next.js, LangGraph, RAG, PostgreSQL, pgvector, FastEmbed",
    links: { "Live demo": "https://research-knowledge-agent.vercel.app", GitHub: "https://github.com/adilsher-dev/Research_Knowledge_Agent", Backend: "https://ai-research-agent-backend-enoo.onrender.com" } },
  { title: "AI Debate Agent", text: "An AI-powered debate application where two AI agents argue from FOR and AGAINST perspectives. The application generates arguments, streams responses, and produces a final verdict.",
    tech: "Python, FastAPI, React, LangChain, Groq API, Llama 3.3 70B",
    links: { "Live demo": "https://ai-agents-ten-theta.vercel.app", GitHub: "https://github.com/adilsher-dev/AI-Agents" } },
  { title: "SafeCircle", text: "A women-safety application designed to provide live journey monitoring, emergency alerts, and safety support. It uses a deterministic rule-based risk assessment engine to evaluate journey conditions and provide safety recommendations.",
    tech: "React.js, Java, Spring Boot, PostgreSQL, REST APIs, JWT, Nominatim, OSRM",
    links: { "Live demo": "https://safecircle-frontend-kbbk.onrender.com/login", GitHub: "https://github.com/adilsher-dev/SafeCircle" } },
];
export const experience = { role: "Software Development Intern", org: "Walmart Global Tech India", when: "June 2025 – July 2025 | Remote",
  points: ["Worked with Core Java and Object-Oriented Programming concepts.", "Practised Data Structures and Java Collections.", "Learned software development lifecycle concepts.", "Gained exposure to code reviews and software development practices."] };
export const education = { degree: "Bachelor of Technology – Computer Engineering", college: "Zakir Husain College of Engineering and Technology, Aligarh Muslim University", when: "2024 – 2028 · CGPA: 8.9" };
// Add real items only, e.g. { Certifications: ["Name, issuer, year"] }.
// The section stays hidden until there is at least one item.
export const achievements: Record<string, string[]> = {
  Certifications: [], Hackathons: [], "Coding achievements": [], "Research work": [], Workshops: [], "Relevant courses": [],
};
