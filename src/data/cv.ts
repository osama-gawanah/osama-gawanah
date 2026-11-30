import owner from "./owner.json";

export const cv = {
  title: "Senior Frontend Developer",
  specialty: "Full-Stack & Creative Technologist",
  summaryLead: "Senior Frontend Developer and Full-Stack Systems Engineer with 4+ years of experience delivering scalable SaaS platforms, multi-tenant e-commerce architectures, and cinematic 60fps web applications.",
  summaryDetail: "Highly proficient in React.js, Next.js, TypeScript, Node.js, NestJS, and PostgreSQL, with specialized expertise in creative motion engineering (Three.js, WebGL, GSAP, Web Audio API). Recognized for engineering robust software reliability, conducting in-depth analytical performance profiling, and providing actionable constructive feedback across cross-functional teams.",
  contacts: [
    { label: owner.location },
    { label: "+972 56 700 8908", href: `tel:${owner.contact.tel}` },
    { label: "osama.jawanh@gmail.com", href: "mailto:osama.jawanh@gmail.com" },
    { label: "Portfolio", href: "/" },
    { label: "LinkedIn", href: owner.contact.social.LinkedIn.url },
    { label: "GitHub", href: "https://github.com/osama-gawanah" },
  ],
  skills: [
    {
      label: "Frontend & Creative Tech",
      items: ["React.js", "Next.js (App Router)", "TypeScript", "JavaScript (ES6+)", "Three.js", "WebGL", "GSAP (ScrollTrigger)", "Framer Motion", "Canvas API", "Web Audio API", "Tailwind CSS", "shadcn/ui", "Native RTL", "60fps Performance"],
    },
    {
      label: "Backend, DB & Cloud",
      items: ["Node.js", "NestJS", "Express.js", "RESTful APIs", "GraphQL (Apollo)", "PostgreSQL", "MySQL", "Prisma ORM", "Redis (Caching & Queues)", "Docker", "CI/CD Pipelines", "Microservices Architecture"],
    },
    {
      label: "AI, Tools & Practices",
      items: ["LangChain", "LangGraph", "LLM API Integration", "TanStack Query", "Zustand", "Jest", "Vitest", "Playwright", "Code Reviews", "Constructive Feedback", "Software Reliability", "Analytical Troubleshooting"],
    },
  ],
  experience: [
    {
      company: "Zaydak",
      location: "Remote",
      role: "Founder & Full-Stack Systems Engineer",
      dates: "Jan 2026 – Present",
      highlights: [
        "Architected a production-grade multi-tenant commerce engine using Next.js 15, TypeScript, NestJS, Prisma ORM, and PostgreSQL with sub-100ms GraphQL latency.",
        "Automated customer support resolution by 70% by integrating autonomous LangChain price-negotiation bots and AI catalog assistants.",
        "Configured Redis caching and edge-middleware routing, achieving 99.99% uptime and zero-downtime custom domain resolution across all tenant stores.",
      ],
    },
    {
      company: "Mlsoon",
      location: "Remote",
      role: "Senior Frontend Developer & Full-Stack Engineer",
      detail: "Sole Frontend Owner",
      dates: "Jan 2026 – Oct 2026",
      highlights: [
        "Spearheaded complete frontend delivery across storefront, merchant portal, and admin console for 50,000+ monthly shoppers using Next.js and TypeScript.",
        "Elevated mobile checkout conversion by 18% through responsive, RTL-first component architectures and fluid micro-interactions.",
        "Optimized initial page load times by 42% (Lighthouse 95+) by implementing TanStack Query caching strategies and route-based code splitting.",
        "Secured 99.9% client-side transaction reliability by integrating multi-tier checkout, automated shipping, and payment APIs.",
      ],
    },
    {
      company: "BitLab",
      location: "Remote",
      role: "Full-Stack & Frontend Developer",
      dates: "May 2025 – Dec 2025",
      highlights: [
        "Engineered clinic operations dashboards (2,000+ daily patients) and QSE Cloud storage interfaces with chunked drag-and-drop uploads and real-time Socket.IO sync.",
        "Championed code quality by conducting peer code reviews and providing constructive feedback that elevated team test coverage to 85% via Vitest and Playwright.",
        "Streamlined GraphQL and REST data transfer overhead by 30% through analytical network profiling and payload optimization.",
      ],
    },
    {
      company: "The Innovation Lab",
      location: "Remote",
      role: "Frontend & Integration Engineer",
      dates: "Dec 2024 – Aug 2025",
      highlights: [
        "Delivered modular Next.js portal interfaces consuming real-time typed GraphQL endpoints, accelerating feature delivery cycles by 25% across 15+ enterprise construction projects.",
        "Rendered interactive Canvas charts and visual telemetry graphs displaying operational metrics for 100+ concurrent construction sites.",
      ],
    },
    {
      company: "DASH",
      location: "Gaza, Palestine",
      role: "Creative Frontend Developer",
      dates: "Jul 2022 – Nov 2024",
      highlights: [
        "Translated complex Figma designs into interactive SVG maps and cultural modules for Historic Jeddah (visitalbalad.com), mapping 50+ heritage landmarks for 100,000+ international tourists.",
        "Implemented advanced 60fps GSAP timeline animations and smooth scrolling that boosted user session duration by 45%.",
      ],
    },
  ],
  projects: [
    {
      title: "Abaya Atelier",
      href: "https://abaya-nine.vercel.app/",
      tools: "Next.js, Tailwind CSS, Framer Motion, Lenis",
      description: "Crafted an interactive luxury editorial atelier and cinematic fashion showcase featuring fluid scroll-driven storytelling and 60fps transitions.",
    },
    {
      title: "OND (Oud & Darbuka)",
      href: "https://web.oudanddarbuka.com/",
      tools: "Next.js, Web Audio API, GSAP",
      description: "Designed a cinematic audio-visual bilingual experience with real-time sound synthesis, reactive visualizers, and fluid motion.",
    },
    {
      title: "Historic Jeddah (Visit Al-Balad)",
      href: "https://visitalbalad.com/",
      tools: "Angular, Interactive Vector Maps, 60fps SVG",
      description: "Built an interactive UNESCO tourism portal featuring custom vector maps, storytelling modules, and 60fps mobile navigation.",
    },
    {
      title: "QSE Cloud Platform",
      href: "https://cloud.qse.group/",
      tools: "React, TypeScript, Zustand, Socket.IO",
      description: "Developed an enterprise cloud storage engine with chunked uploads, RBAC permissions, and live transfer sync.",
    },
    {
      title: "Noon Alif Yaa",
      href: "https://www.ay.sa/",
      tools: "React, Modular Page Builder",
      description: "Launched a corporate digital platform integrated with a backend-controlled page-building system.",
    },
  ],
  education: {
    degree: "Bachelor of Engineering (B.Eng.) in Computer Systems Engineering",
    school: "Al-Azhar University of Gaza",
    year: "2025",
    logoUrl: owner.education[0].logoUrl,
  },
  languages: [
    { name: "Arabic", proficiency: "Native" },
    { name: "English", proficiency: "Professional Working Proficiency" },
  ],
};
