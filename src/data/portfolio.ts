import owner from "./owner.json";
export const profile = {
 name: owner.nameAr, englishName: owner.name, title: owner.titleAr,
 email: owner.contact.email, phone: owner.contact.tel, location: owner.locationAr,
 whatsapp: owner.contact.social.WhatsApp.url, linkedin: owner.contact.social.LinkedIn.url,
 logo: "/images/osama-logo.png", hoverLogo: "/images/osama-logo.png", footerLogo: "/images/osama-footer-symbol.png",
 portrait: owner.portrait, intro: owner.intro, statement: owner.statement,
 background: owner.background, note: owner.note, footer: owner.footer,
};
export const projects = owner.projects.map(project => ({
  title: project.title,
  image: project.imageView,
  href: project.href ?? project.imageView,
  previewOnly: !project.href,
  featured: project.featured === true,
}));
export const featuredProjects = projects.filter(project => project.featured);
// Six cards keep the original reel length and put the portrait handoff on time.
export const homepageReelProjects = featuredProjects.slice(0, 6);
export const backendSkills = ["Node.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "Docker"];
export const skillGroups = [
 {title: "تطوير الواجهات", skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"], tools: [{name:"React",href:"https://react.dev"},{name:"Next.js",href:"https://nextjs.org"}]},
 {title: "الواجهات والأنظمة", skills: ["Tailwind CSS", "Sass", "Responsive UI", "RTL", "Component Libraries"], tools: [{name:"Tailwind CSS",href:"https://tailwindcss.com"},{name:"TypeScript",href:"https://www.typescriptlang.org"}]},
 {title: "البيانات والتكامل", skills: ["GraphQL", "REST API", "React Query", "Zustand", "Redux"], tools: [{name:"GraphQL",href:"https://graphql.org"},{name:"React Query",href:"https://tanstack.com/query"}]},
 {
   "title": "الباك إند وقواعد البيانات",
   "skills": backendSkills,
   "tools": [
     {
       "name": "Node.js",
       "href": "https://nodejs.org/"
     },
     {
       "name": "NestJS",
       "href": "https://nestjs.com/"
     },
     {
       "name": "PostgreSQL",
       "href": "https://www.postgresql.org/"
     }
   ]
 },
 {
   "title": "التطوير والبناء",
   "skills": [
     "AI",
     "Design Engineering"
   ],
   "tools": [
     {
       "name": "Claude Code",
       "href": "https://claude.com/product/claude-code"
     },
     {
       "name": "Codex",
       "href": "https://openai.com/codex/"
     },
     {
       "name": "Cursor",
       "href": "https://cursor.com/"
     },
     {
       "name": "VS Code",
       "href": "https://code.visualstudio.com/"
     },
     {
       "name": "Qwik",
       "href": "https://qwik.dev/"
     },
     {
       "name": "Astro",
       "href": "https://astro.build/"
     }
   ]
 },
];

export const heroConfig = {
  colors: ["#0011ff", "#f6f8ff", "#a3b6ff", "#3a40f8"],
  hoverPalette: ["#c41f0a", "#fff6f1", "#ffb08f", "#ee2a0b"],
  shape: "pinch", characters: " =+xX0S8#@", cellSize: 10,
  density: 1, glyphOpacity: .45, glow: .72, depthOfField: .44,
  flicker: .48, softness: .66, scale: 1.35, flow: 2, speed: .94,
  gradientOpacity: .83, grain: .21, variation: 16,
  mouseInteraction: true, scrambleRadius: .13, clickEffect: "burst",
  hoverColor: "#90150b", height: 480, fade: 185, curve: 52,
  motion: 1.1, shift: 81,
};
