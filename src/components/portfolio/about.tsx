"use client";

import Image from "next/image";
import { AlignRight, Blocks, Braces, MonitorSmartphone, PencilRuler, Sparkles } from "lucide-react";
import { usePortfolioLocale } from "@/i18n/portfolio-locale";
import Script from "next/script";
import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { profile, skillGroups } from "@/data/portfolio";
import { cvMarkup } from "@/lib/portfolio/cv-markup";

const technologyLogos: Readonly<Record<string, string | undefined>> = {
  React: "react",
  "Next.js": "nextjs",
  TypeScript: "typescript",
  JavaScript: "javascript",
  HTML5: "html5",
  CSS3: "css3",
  "Tailwind CSS": "tailwind",
  Sass: "sass",
  GraphQL: "graphql",
  "React Query": "react-query",
  Redux: "redux",
  "Node.js": "nodejs",
  NestJS: "nestjs",
  PostgreSQL: "postgresql",
  Prisma: "prisma",
  Redis: "redis",
  Docker: "docker",
  "Claude Code": "claude",
  Codex: "openai",
  Cursor: "cursor",
  "VS Code": "vscode",
  Qwik: "qwik",
  Astro: "astro",
};

const skillIcons: Readonly<Record<string, typeof Blocks | undefined>> = {
  "Responsive UI": MonitorSmartphone,
  RTL: AlignRight,
  "Component Libraries": Blocks,
  "REST API": Braces,
  AI: Sparkles,
  "Design Engineering": PencilRuler,
};

function SkillIcon({ name }: { name: string }) {
  const logo = technologyLogos[name];
  const src = name === "Zustand" ? "/zustand-original.svg" : logo && `/images/technology/${logo}.svg`;
  const Icon = skillIcons[name];

  if (src) {
    return <span className="abx__tech-logo" aria-hidden="true"><Image src={src} alt="" width={18} height={18} unoptimized /></span>;
  }
  return Icon ? <Icon size={16} aria-hidden="true" /> : null;
}

export function About() {
  const { copy, direction, href } = usePortfolioLocale();
  const host = useRef<HTMLDivElement>(null);
  const words = copy.statement.split(" ");
  useEffect(() => {
    const element = host.current;
    const openMessage = (event: Event) => { event.stopPropagation(); window.open(profile.whatsapp, "_blank", "noopener,noreferrer"); };
    element?.addEventListener("aboutmessage", openMessage, true);
    return () => element?.removeEventListener("aboutmessage", openMessage, true);
  }, []);
  return <div className="abx-container" ref={host}>
    <section id="about" className="abx" dir={direction} data-footer-edge-source="" data-pin="" style={{ width: "100%", "--page-bg": "var(--token-42f80aff-dba9-4139-a7fa-d3b714fb3c4c)", "--page-ink": "var(--token-a144ca9a-12e3-46e4-b229-581c790c0a65)", "--abx-span": "260svh", "--abx-land": "48px" } as CSSProperties}>
      <div className="abx__head">
        <figure className="abx__portrait abx__reveal" id="about-portrait"><Image unoptimized src={profile.portrait} alt={copy.portrait} width={1122} height={1402} loading="lazy" /></figure>
        <div className="abx__intro"><h2 className="abx__title abx__reveal" style={{ fontFamily: "var(--title-font)", "--d": 1 } as CSSProperties}>{copy.aboutTitle}</h2><p className="abx__statement abx__reveal" style={{ "--d": 2 } as CSSProperties}>{words.map((word, index) => <Fragment key={index}><span className="abx__word" style={{ "--i": index, "--n": words.length } as CSSProperties}>{word}</span>{" "}</Fragment>)}</p></div>
      </div>
      <div className="abx__run"><div className="abx__main">
        <div className="abx__copy abx__reveal"><p>{copy.background}</p></div>
        <div className="abx__show"><div className="abx__stage abx__reveal" style={{ "--d": .75 } as CSSProperties}>
          <a className="abx__skip" id="about-skip" href="#about-kit">{copy.skipScene}</a>
          <div className="abx__stage-box" id="about-stage" dir="ltr" />
          <p className="abx__sr" id="about-live" aria-live="polite" />
          <template id="about-cv" dangerouslySetInnerHTML={{ __html: cvMarkup }} />
          <noscript><a className="abx__nojs" href={href("/cv")}>{copy.cv}</a></noscript>
        </div><div className="abx__note abx__reveal" style={{ "--d": 1.4 } as CSSProperties}><p>{copy.note}</p></div></div>
      </div></div>
      <ol className="abx__kit" id="about-kit">{skillGroups.map((group, index) => <li className="abx__group abx__reveal" id={`about-group-${index + 1}`} data-layer={`group-${index + 1}`} key={group.title}>
        <span className="abx__num" aria-hidden="true">0{index + 1}</span><h3 className="abx__group-title">{copy.skillGroups[index]}</h3>
        <div className="abx__group-body">
          <ul className="abx__skills">
            {group.skills.map(skill => <li key={skill}><SkillIcon name={skill} /><span>{skill}</span></li>)}
          </ul>
          <ul className="abx__tools">
            {group.tools.map((tool, toolIndex) => (
              <li key={tool.name}>
                <a className="abx__tool" id={`about-tool-${index + 1}-${toolIndex + 1}`} href={tool.href} target="_blank" rel="noopener noreferrer">
                  <SkillIcon name={tool.name} /><span>{tool.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </li>)}</ol>
    </section>
    <Script id="portfolio-about" src="/animations/about.js" type="module" strategy="afterInteractive" />
  </div>;
}
